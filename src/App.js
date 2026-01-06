import React, { useState, useEffect } from 'react';
import { Gift, Zap, Clock, Star, ChevronRight, Check, Sparkles, TrendingUp, Trophy, Target, Flame, ArrowRight, Copy, Share2, ShoppingCart, X, Tag, Percent } from 'lucide-react';

const RewardsPlatform = () => {
  const [activeView, setActiveView] = useState('product');
  const [scratchCards, setScratchCards] = useState([
    { id: 1, scratched: false, reward: '₹50 OFF', discount: 50, type: 'flat', color: 'from-purple-500 to-pink-500', code: 'SAVE50OFF' },
    { id: 2, scratched: false, reward: '15% OFF', discount: 15, type: 'percent', color: 'from-blue-500 to-cyan-500', code: 'SAVE15PCT' },
    { id: 3, scratched: false, reward: 'FREE SHIP', discount: 0, type: 'shipping', color: 'from-green-500 to-emerald-500', code: 'FREESHIP' },
  ]);
  const [showRewardAnimation, setShowRewardAnimation] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeRewards, setActiveRewards] = useState([]);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [showRedeemModal, setShowRedeemModal] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Wireless Mouse', price: 799, image: '🖱️', qty: 1 },
    { id: 2, name: 'USB-C Cable', price: 299, image: '🔌', qty: 1 },
    { id: 3, name: 'Phone Case', price: 499, image: '📱', qty: 1 },
  ]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    if (activeView === 'rewards') {
      setShowRewardAnimation(true);
      setTimeout(() => setShowRewardAnimation(false), 2000);
    }
  }, [activeView]);

  useEffect(() => {
    if (activeView === 'rewards' && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [activeView, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleScratch = (id) => {
    const card = scratchCards.find(c => c.id === id);
    if (!card.scratched) {
      setScratchCards(prev => prev.map(c => 
        c.id === id ? { ...c, scratched: true } : c
      ));
      setActiveRewards(prev => [...prev, card]);
    }
  };

  const handleCheckout = () => {
    setActiveView('rewards');
  };

  const copyCode = (code) => {
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleRedeemClick = (reward) => {
    setSelectedReward(reward);
    setShowRedeemModal(true);
  };

  const calculateDiscount = (reward) => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
    if (reward.type === 'flat') {
      return Math.min(reward.discount, subtotal);
    } else if (reward.type === 'percent') {
      return Math.floor((subtotal * reward.discount) / 100);
    } else if (reward.type === 'shipping') {
      return 40; // Flat shipping charge
    }
    return 0;
  };

  const calculateTotal = () => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = appliedCoupon?.type === 'shipping' ? 0 : 40;
    const discount = appliedCoupon ? calculateDiscount(appliedCoupon) : 0;
    return { subtotal, shipping, discount, total: subtotal + shipping - discount };
  };

  const handleApplyCoupon = () => {
    setAppliedCoupon(selectedReward);
    setShowRedeemModal(false);
  };

  const updateQuantity = (id, change) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + change) } : item
    ));
  };

  const removeItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  // Product View
  const ProductView = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="text-gray-600 hover:text-gray-900">
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <div className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              RewardShop
            </div>
          </div>
          <div className="flex items-center gap-2 bg-purple-50 px-3 py-1.5 rounded-full">
            <Gift className="w-4 h-4 text-purple-600" />
            <span className="text-xs font-semibold text-purple-600">Win Rewards!</span>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
          <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
            <span className="text-8xl">🎧</span>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-2 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-sm text-gray-600">(4.8)</span>
            </div>
            <h1 className="text-xl font-bold mb-1">Premium Wireless Headphones</h1>
            <p className="text-sm text-gray-600 mb-3">Noise cancelling • 40hr battery</p>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-3xl font-bold text-purple-600">₹2,999</span>
              <span className="text-lg text-gray-400 line-through">₹4,999</span>
              <span className="text-sm font-semibold text-green-600">40% OFF</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-4 mb-4 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="text-sm font-semibold">🎉 SPECIAL OFFER</span>
            </div>
            <h3 className="text-lg font-bold mb-1">Unlock 3 Instant Rewards!</h3>
            <p className="text-sm text-purple-100 mb-3">
              Complete your order and scratch cards to win discounts, cashback & more
            </p>
            <div className="flex gap-2">
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-lg p-2 text-center">
                <div className="text-2xl mb-1">💰</div>
                <p className="text-xs">Instant Discount</p>
              </div>
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-lg p-2 text-center">
                <div className="text-2xl mb-1">🎁</div>
                <p className="text-xs">Mystery Gift</p>
              </div>
              <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-lg p-2 text-center">
                <div className="text-2xl mb-1">🔥</div>
                <p className="text-xs">Bonus Coins</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span className="text-sm font-semibold">🔥 Live Activity</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
              <div className="flex-1 text-xs">
                <span className="font-semibold">Ananya</span> won ₹100 cashback
              </div>
              <span className="text-xs text-gray-500">2m ago</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">R</div>
              <div className="flex-1 text-xs">
                <span className="font-semibold">Rahul</span> unlocked free shipping
              </div>
              <span className="text-xs text-gray-500">5m ago</span>
            </div>
          </div>
        </div>

        <button 
          onClick={handleCheckout}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
        >
          Buy Now & Unlock Rewards 🎁
        </button>
      </div>
    </div>
  );

  // Rewards Dashboard
  const RewardsView = () => {
    const totals = calculateTotal();
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 pb-24">
        {showRewardAnimation && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
            <div className="bg-white rounded-3xl p-8 mx-4 text-center animate-bounce">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-bold mb-2">Order Confirmed!</h2>
              <p className="text-gray-600">Your rewards are ready...</p>
            </div>
          </div>
        )}

        {/* Redeem Modal */}
        {showRedeemModal && selectedReward && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
            <div className="bg-white rounded-t-3xl w-full max-w-lg p-6 animate-slide-up">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Use This Reward</h3>
                <button onClick={() => setShowRedeemModal(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className={`bg-gradient-to-r ${selectedReward.color} rounded-2xl p-6 text-white mb-4`}>
                <div className="text-3xl font-black mb-2">{selectedReward.reward}</div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
                  <code className="text-sm font-mono font-bold">{selectedReward.code}</code>
                </div>
              </div>

              {cartItems.length > 0 ? (
                <>
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2 text-sm text-gray-600">Items in Cart ({cartItems.length})</h4>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {cartItems.map(item => (
                        <div key={item.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                          <span className="text-2xl">{item.image}</span>
                          <div className="flex-1">
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-gray-600">₹{item.price} × {item.qty}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-4 mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">₹{totals.subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-semibold">
                        {selectedReward.type === 'shipping' ? (
                          <span className="text-green-600 line-through">₹40</span>
                        ) : '₹40'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-green-600 font-semibold">Discount</span>
                      <span className="text-green-600 font-semibold">-₹{calculateDiscount(selectedReward)}</span>
                    </div>
                    <div className="border-t border-purple-200 pt-2 mt-2 flex justify-between">
                      <span className="font-bold">Total</span>
                      <span className="font-bold text-purple-600 text-lg">
                        ₹{totals.subtotal + (selectedReward.type === 'shipping' ? 0 : 40) - calculateDiscount(selectedReward)}
                      </span>
                    </div>
                  </div>

                  <button 
                    onClick={handleApplyCoupon}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold active:scale-95 transition-transform"
                  >
                    Apply & Checkout Now
                  </button>
                </>
              ) : (
                <div className="text-center py-8">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-600 mb-4">Your cart is empty</p>
                  <button 
                    onClick={() => setShowRedeemModal(false)}
                    className="bg-purple-600 text-white px-6 py-3 rounded-xl font-semibold"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <button 
              onClick={() => setActiveView('product')}
              className="text-white hover:bg-white/10 p-1 rounded-lg transition-colors"
            >
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            <div className="flex-1">
              <p className="text-sm opacity-90">Order #HD2024789</p>
              <h1 className="text-2xl font-bold">Your Rewards 🎁</h1>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-bold">{formatTime(timeLeft)}</span>
              </div>
              <p className="text-xs opacity-90">Expires soon!</p>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between">
            <div>
              <p className="text-xs opacity-90">Total Saved Today</p>
              <p className="text-2xl font-bold">₹{activeRewards.reduce((sum, r) => sum + (r.discount || 50), 0)}</p>
            </div>
            <Trophy className="w-8 h-8" />
          </div>
        </div>

        <div className="px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">Scratch & Win</h2>
            <span className="text-sm text-purple-600 font-semibold">
              {scratchCards.filter(c => !c.scratched).length} left
            </span>
          </div>

          <div className="space-y-3 mb-6">
            {scratchCards.map((card) => (
              <div key={card.id} className="relative">
                {!card.scratched ? (
                  <button
                    onClick={() => handleScratch(card.id)}
                    className={`w-full bg-gradient-to-r ${card.color} rounded-2xl p-6 text-white shadow-lg active:scale-95 transition-transform relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-white/10" style={{
                      backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)'
                    }}></div>
                    <div className="relative flex items-center justify-between">
                      <div className="text-left">
                        <div className="text-3xl mb-2">🎁</div>
                        <p className="text-sm font-semibold mb-1">Scratch Card #{card.id}</p>
                        <p className="text-xs opacity-90">Tap to reveal your reward</p>
                      </div>
                      <Sparkles className="w-8 h-8 animate-pulse" />
                    </div>
                  </button>
                ) : (
                  <div className={`w-full bg-gradient-to-r ${card.color} rounded-2xl p-6 text-white shadow-lg relative overflow-hidden`}>
                    <div className="absolute top-0 right-0">
                      <div className="text-6xl opacity-20">🎉</div>
                    </div>
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-2">
                        <Check className="w-5 h-5" />
                        <span className="text-sm font-semibold">UNLOCKED!</span>
                      </div>
                      <div className="text-4xl font-black mb-2">{card.reward}</div>
                      <p className="text-sm opacity-90 mb-3">Use on items in your cart</p>
                      <div className="flex gap-2">
                        <div className="flex-1 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                          <code className="text-sm font-mono font-bold">{card.code}</code>
                        </div>
                        <button 
                          onClick={() => copyCode(card.code)}
                          className="bg-white text-purple-600 px-4 py-2 rounded-lg text-xs font-semibold active:scale-95 transition-transform flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" />
                          {copiedCode ? 'Done!' : 'Copy'}
                        </button>
                      </div>
                      <button
                        onClick={() => handleRedeemClick(card)}
                        className="w-full mt-3 bg-white text-purple-600 py-3 rounded-xl font-bold active:scale-95 transition-transform flex items-center justify-center gap-2"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Redeem Now
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg mb-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-bold">Bonus Spin Wheel</h3>
                <p className="text-xs text-gray-600">One more chance to win!</p>
              </div>
              <Target className="w-8 h-8 text-purple-600" />
            </div>
            <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
              <Flame className="w-5 h-5" />
              Spin Now (Free!)
            </button>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-4 text-white shadow-lg mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Share2 className="w-5 h-5" />
              <h3 className="font-bold">Invite & Earn</h3>
            </div>
            <p className="text-sm opacity-90 mb-3">
              Share with friends and get ₹100 when they make their first purchase
            </p>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 mb-3">
              <p className="text-xs opacity-90 mb-1">Your Referral Code</p>
              <div className="flex items-center justify-between">
                <code className="text-lg font-bold font-mono">FRIEND100</code>
                <button className="bg-white text-blue-600 px-3 py-1 rounded-lg text-xs font-semibold active:scale-95 transition-transform">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Cart Preview */}
        {cartItems.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4">
            <div className="max-w-lg mx-auto">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-purple-600" />
                  <span className="font-semibold">{cartItems.length} items in cart</span>
                </div>
                {appliedCoupon && (
                  <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded-full">
                    <Tag className="w-3 h-3 text-green-600" />
                    <span className="text-xs font-semibold text-green-600">{appliedCoupon.code}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total</p>
                  <p className="text-xl font-bold text-purple-600">₹{totals.total}</p>
                  {appliedCoupon && (
                    <p className="text-xs text-green-600">Saved ₹{totals.discount}!</p>
                  )}
                </div>
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-bold active:scale-95 transition-transform">
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}

        <style jsx>{`
          @keyframes slide-up {
            from {
              transform: translateY(100%);
            }
            to {
              transform: translateY(0);
            }
          }
          .animate-slide-up {
            animation: slide-up 0.3s ease-out;
          }
        `}</style>
      </div>
    );
  };

  return activeView === 'product' ? <ProductView /> : <RewardsView />;
};

export default RewardsPlatform;