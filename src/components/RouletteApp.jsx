import { useState, useEffect, useRef } from 'react';
import { db } from '../services/firebaseConfig';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from 'firebase/firestore';
import { Loader } from 'lucide-react';

function RouletteApp() {
  const [showModal, setShowModal] = useState(false);
  const [items, setItems] = useState([]);
  const [newLabel, setNewLabel] = useState('');
  const [newColor, setNewColor] = useState('#10b981');
  const [editingItem, setEditingItem] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [winner, setWinner] = useState(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'rouletteItems'),
      (snapshot) => {
        const itemsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setItems(itemsData);
      }
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      drawRoulette();
    }
  }, [items, rotation]);

  const drawRoulette = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 180;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (items.length === 0) {
      ctx.fillStyle = '#e5e7eb';
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.fill();
      ctx.fillStyle = '#6b7280';
      ctx.font = '16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Tambahkan item', centerX, centerY);
      return;
    }

    const anglePerItem = (2 * Math.PI) / items.length;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.translate(-centerX, -centerY);

    items.forEach((item, index) => {
      const startAngle = index * anglePerItem;
      const endAngle = startAngle + anglePerItem;

      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + anglePerItem / 2);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Arial';
      ctx.fillText(item.label, radius * 0.6, 5);
      ctx.restore();
    });

    ctx.restore();

    // PERBAIKAN 1: Menggambar panah penunjuk (Arrow) agar pas di dalam canvas
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.moveTo(centerX, 25); // Ujung panah menyentuh bagian atas roda
    ctx.lineTo(centerX - 15, 0); // Sudut kiri atas
    ctx.lineTo(centerX + 15, 0); // Sudut kanan atas
    ctx.closePath();
    ctx.fill();

    // Titik pusat roda
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 15, 0, 2 * Math.PI);
    ctx.fill();
  };

  const handleAddItem = async () => {
    if (!newLabel.trim()) return;

    try {
      await addDoc(collection(db, 'rouletteItems'), {
        label: newLabel.trim(),
        color: newColor,
      });
      setNewLabel('');
      setNewColor('#10b981');
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setNewLabel(item.label);
    setNewColor(item.color);
  };

  const handleUpdateItem = async () => {
    if (!newLabel.trim() || !editingItem) return;

    try {
      await updateDoc(doc(db, 'rouletteItems', editingItem.id), {
        label: newLabel.trim(),
        color: newColor,
      });
      setEditingItem(null);
      setNewLabel('');
      setNewColor('#10b981');
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await deleteDoc(doc(db, 'rouletteItems', id));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setNewLabel('');
    setNewColor('#10b981');
  };

  const spinRoulette = () => {
    if (items.length === 0 || isSpinning) return;

    setIsSpinning(true);
    setWinner(null);

    const spins = 5 + Math.random() * 5;
    const extraDegrees = Math.random() * 360;
    const totalRotation = spins * 360 + extraDegrees;
    const duration = 4000;
    const startTime = Date.now();
    const startRotation = rotation;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentRotation = startRotation + totalRotation * easeOut;

      setRotation(currentRotation % 360);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);

        const finalRotation = currentRotation % 360;
        const anglePerItem = 360 / items.length;
        
        // PERBAIKAN 2: Logika Matematika Pemenang
        // Panah ada di posisi atas (270 derajat pada canvas).
        // Kita hitung item mana yang jatuh di posisi 270 derajat saat putaran berhenti.
        let adjustedAngle = (270 - finalRotation + 360) % 360;
        const winnerIndex = Math.floor(adjustedAngle / anglePerItem) % items.length;

        setWinner(items[winnerIndex]);
      }
    };

    requestAnimationFrame(animate);
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 bg-teal-600 text-white rounded-full shadow-xl p-4 hover:scale-110 hover:bg-teal-700 transition-all duration-300 z-50"
      >
        <Loader className="w-6 h-6 animate-spin" />
      </button>

      {showModal && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl p-6 w-[90vw] h-[90vh] overflow-auto relative shadow-2xl">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full p-2 transition-all"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex flex-col space-y-6">
              <h1 className="text-3xl font-bold text-gray-800 text-center">
                🎡 Roulette System
              </h1>

              <div className="flex justify-center items-center my-6 relative">
                <canvas
                  ref={canvasRef}
                  width={400}
                  height={400}
                  className="border-4 border-gray-200 rounded-full shadow-lg bg-gray-50"
                />
              </div>

              <div className="flex justify-center">
                <button
                  onClick={spinRoulette}
                  disabled={isSpinning || items.length === 0}
                  className="bg-teal-600 text-white rounded-xl px-8 py-3 hover:bg-teal-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-lg shadow-md hover:shadow-lg"
                >
                  {isSpinning ? 'Berputar...' : 'SPIN!'}
                </button>
              </div>

              {winner && (
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl p-4 text-center shadow-lg">
                  <p className="text-2xl font-bold">🎉 Pemenang: {winner.label} 🎉</p>
                </div>
              )}

              <div className="border-t-2 border-gray-200 pt-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  {editingItem ? '✏️ Edit Item' : '➕ Tambah Item'}
                </h2>

                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                  <input
                    type="text"
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="Nama item..."
                    className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        editingItem ? handleUpdateItem() : handleAddItem();
                      }
                    }}
                  />
                  <input
                    type="color"
                    value={newColor}
                    onChange={(e) => setNewColor(e.target.value)}
                    className="w-20 h-12 border border-gray-300 rounded-lg cursor-pointer"
                  />
                  {editingItem ? (
                    <>
                      <button
                        onClick={handleUpdateItem}
                        className="bg-blue-600 text-white rounded-lg px-6 py-3 hover:bg-blue-700 transition-all font-semibold"
                      >
                        Update
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="bg-gray-500 text-white rounded-lg px-6 py-3 hover:bg-gray-600 transition-all font-semibold"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={handleAddItem}
                      className="bg-teal-600 text-white rounded-lg px-6 py-3 hover:bg-teal-700 transition-all font-semibold"
                    >
                      Tambah
                    </button>
                  )}
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  📋 Daftar Item ({items.length})
                </h3>

                {items.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <p className="text-lg">Belum ada item. Tambahkan item pertama!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all shadow-sm"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div
                            className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="font-medium text-gray-800">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEditItem(item)}
                            className="text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-all"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteItem(item.id)}
                            className="text-red-600 hover:bg-red-100 p-2 rounded-lg transition-all"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default RouletteApp;