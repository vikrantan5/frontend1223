import { useState } from 'react';
import { Calendar, Gift, Trophy, Star, TrendingUp, Gamepad2, Zap, Crown, Medal } from 'lucide-react';

const fashionBg = "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80"; // Fashion runway Unsplash

interface Achievement {
  id: string;
  name: string;
  icon: React.ReactNode;
  earned: boolean;
  description: string;
}

interface Reward {
  id: string;
  title: string;
  description: string;
  type: 'discount' | 'access' | 'invitation';
  value: string;
  claimed: boolean;
}

interface Milestone {
  name: string;
  progress: number;
  total: number;
}

const GamificationHub = () => {
  const [dailyStreak] = useState(7);
  const [selectedPoll, setSelectedPoll] = useState('');

  const achievements: Achievement[] = [
    {
      id: '1',
      name: 'Grand Master',
      icon: <Crown className="h-8 w-8 text-amber-400" />,
      earned: true,
      description: 'Reached the highest level'
    },
    {
      id: '2',
      name: 'Style Curator',
      icon: <Star className="h-8 w-8 text-emerald-400" />,
      earned: true,
      description: 'Curated 50 looks'
    },
    {
      id: '3',
      name: 'Fashion Explorer',
      icon: <TrendingUp className="h-8 w-8 text-purple-400" />,
      earned: true,
      description: 'Discovered 100 designers'
    },
    {
      id: '4',
      name: 'Community Builder',
      icon: <Medal className="h-8 w-8 text-gray-400" />,
      earned: false,
      description: 'Invited 10 friends'
    },
    {
      id: '5',
      name: 'Trendsetter',
      icon: <Zap className="h-8 w-8 text-gray-400" />,
      earned: false,
      description: 'Created viral look'
    },
    {
      id: '6',
      name: 'Innovator',
      icon: <Trophy className="h-8 w-8 text-gray-400" />,
      earned: false,
      description: 'Tried beta features'
    },
  ];

  const rewards: Reward[] = [
    {
      id: '1',
      title: '15% Off Next Purchase',
      description: 'Save on your next order. Expires soon!',
      type: 'discount',
      value: '15%',
      claimed: false
    },
    {
      id: '2',
      title: 'Exclusive Beta Access',
      description: 'Be first to try our new features',
      type: 'access',
      value: 'Beta',
      claimed: false
    },
    {
      id: '3',
      title: 'VIP Event Invitation',
      description: 'Access to our annual exclusive community event',
      type: 'invitation',
      value: 'VIP',
      claimed: true
    },
  ];

  const milestones: Milestone[] = [
    { name: 'Explorer Tier', progress: 75, total: 100 },
    { name: 'Quest Master', progress: 60, total: 100 },
    { name: 'Social Butterfly', progress: 35, total: 100 },
  ];

  const pollOptions = [
    'New discounts on exclusive items',
    'Exclusive experiences',
    'Early merchandise',
    'Donations to charity'
  ];

  return (
  <div className="min-h-screen relative overflow-hidden">
      {/* Fashion Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img src={fashionBg} alt="Fashion runway background" className="w-full h-full object-cover opacity-60" style={{position:'absolute', inset:0}} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#f5ecd7cc] via-[#c7e5c1cc] to-[#a68b6bcc] mix-blend-multiply" />
      </div>

      {/* Subtle Pattern Overlay (optional, beige/green/brown) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 20% 80%, #a68b6b 1px, transparent 1px),
                         radial-gradient(circle at 80% 20%, #c7e5c1 1px, transparent 1px),
                         radial-gradient(circle at 40% 40%, #f5ecd7 1px, transparent 1px)`,
        backgroundSize: '60px 60px, 80px 80px, 40px 40px'
      }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        {/* Enhanced Header */}
        <div className="text-center mb-12 relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="w-96 h-96 bg-gradient-to-br from-amber-200 to-emerald-200 rounded-full blur-3xl"></div>
          </div>
          <div className="relative z-10">
            <h1 className="font-serif text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-amber-600 via-emerald-600 to-purple-600 bg-clip-text text-transparent drop-shadow-2xl">
              Your Gamification Hub
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-emerald-500 mx-auto mb-4 rounded-full"></div>
            <p className="text-stone-600 font-medium text-xl max-w-2xl mx-auto">
              Track your progress and unlock exclusive rewards in your fashion journey
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Enhanced Daily Streak */}
          <div className="col-span-1 group">
            <div className="bg-gradient-to-br from-amber-50/95 to-stone-100/95 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-amber-300/60 hover:border-amber-400/80 transition-all duration-500 hover:scale-105 hover:shadow-amber-300/40 hover:shadow-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-100/30 via-transparent to-green-100/20"></div>
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-300/30 to-yellow-600/20 rounded-full blur-xl"></div>
              
              <div className="relative p-8 text-center">
                <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-amber-600 via-amber-700 to-yellow-700 flex items-center justify-center mb-6 shadow-xl border-4 border-white/50 group-hover:rotate-12 transition-transform duration-500">
                  <Calendar className="h-10 w-10 text-white drop-shadow-lg" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-amber-800 mb-2">Daily Streak</h3>
                <div className="text-5xl font-black bg-gradient-to-r from-amber-700 to-amber-800 bg-clip-text text-transparent mb-3">
                  {dailyStreak} <span className="text-2xl">Days</span>
                </div>
                <p className="text-amber-700 mb-6 leading-relaxed">
                  Keep up the great work! Check in daily to extend your streak and earn bonus points.
                </p>
                <button className="w-full py-4 px-6 bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-700 text-white font-bold rounded-2xl shadow-xl border-2 border-white/20 hover:shadow-2xl hover:scale-105 transition-all duration-300 text-lg">
                  Check In Now
                </button>
              </div>
            </div>
          </div>

          {/* Enhanced Reward Wallet */}
          <div className="col-span-1 lg:col-span-2 group">
            <div className="bg-gradient-to-br from-white/90 to-emerald-50/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-emerald-200/50 hover:border-emerald-300/80 transition-all duration-500 hover:scale-[1.02] hover:shadow-emerald-200/50 hover:shadow-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-amber-500/5"></div>
              <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-emerald-300/20 to-teal-300/20 rounded-full blur-xl"></div>
              
              <div className="relative p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl shadow-lg">
                    <Gift className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-stone-700">Reward Wallet</h3>
                </div>
                
                <div className="space-y-4">
                  {rewards.map((reward) => (
                    <div 
                      key={reward.id} 
                      className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:scale-[1.02] ${
                        reward.claimed 
                          ? 'bg-gradient-to-r from-stone-100/80 to-stone-200/80 border-stone-300/50 opacity-75' 
                          : 'bg-gradient-to-r from-white/80 to-stone-50/80 border-stone-300/50 hover:border-emerald-300/80 hover:shadow-xl'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white/50 ${
                            reward.type === 'discount' ? 'bg-gradient-to-br from-emerald-500 to-teal-500' :
                            reward.type === 'access' ? 'bg-gradient-to-br from-purple-500 to-pink-500' : 
                            'bg-gradient-to-br from-amber-500 to-orange-500'
                          }`}>
                            {reward.type === 'discount' && <span className="text-white font-bold text-lg">{reward.value}</span>}
                            {reward.type === 'access' && <Star className="h-7 w-7 text-white" />}
                            {reward.type === 'invitation' && <Crown className="h-7 w-7 text-white" />}
                          </div>
                          <div>
                            <h4 className="font-bold text-lg text-stone-700">{reward.title}</h4>
                            <p className="text-stone-600">{reward.description}</p>
                          </div>
                        </div>
                        <button 
                          disabled={reward.claimed}
                          className={`px-6 py-3 font-bold rounded-2xl border-2 shadow-lg transition-all duration-300 ${
                            reward.claimed 
                              ? 'border-stone-300 bg-stone-200/80 text-stone-500 cursor-not-allowed' 
                              : 'border-emerald-300 bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:scale-105 hover:shadow-xl'
                          }`}
                        >
                          {reward.claimed ? 'Claimed' : 
                           reward.type === 'invitation' ? 'RSVP' : 
                           reward.type === 'access' ? 'Join' : 'Claim'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Enhanced Achievements */}
          <div className="group">
            <div className="bg-gradient-to-br from-white/90 to-purple-50/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-purple-200/50 hover:border-purple-300/80 transition-all duration-500 hover:scale-[1.02] hover:shadow-purple-200/50 hover:shadow-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-pink-500/5"></div>
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-300/20 to-pink-300/20 rounded-full blur-xl"></div>
              
              <div className="relative p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg">
                    <Trophy className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-stone-700">Achievement Badges</h3>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  {achievements.map((achievement) => (
                    <div 
                      key={achievement.id}
                      className={`text-center p-4 rounded-2xl transition-all duration-300 border-2 hover:scale-105 ${
                        achievement.earned 
                          ? 'bg-gradient-to-br from-emerald-50/80 to-teal-50/80 border-emerald-200/50 hover:border-emerald-300/80 hover:shadow-lg' 
                          : 'bg-gradient-to-br from-stone-100/80 to-stone-200/80 border-stone-300/50 opacity-60'
                      }`}
                    >
                      <div className="mb-3 flex justify-center">
                        <div className={`p-2 rounded-xl ${achievement.earned ? 'bg-white/80 shadow-lg' : 'bg-stone-200/80'}`}>
                          {achievement.icon}
                        </div>
                      </div>
                      <h4 className="font-bold text-sm text-stone-700">{achievement.name}</h4>
                      <p className="text-xs text-stone-600 mt-1">{achievement.description}</p>
                      {achievement.earned && (
                        <div className="mt-2 inline-block px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold rounded-full shadow-lg">
                          Earned
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Progress Milestones */}
          <div className="group">
            <div className="bg-gradient-to-br from-white/90 to-amber-50/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-amber-200/50 hover:border-amber-300/80 transition-all duration-500 hover:scale-[1.02] hover:shadow-amber-200/50 hover:shadow-3xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-orange-500/5"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-br from-amber-300/20 to-orange-300/20 rounded-full blur-xl"></div>
              
              <div className="relative p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl shadow-lg">
                    <TrendingUp className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-stone-700">Progress Milestones</h3>
                </div>
                
                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="relative">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-bold text-lg text-stone-700">{milestone.name}</h4>
                        <span className="text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                          {milestone.progress}% Complete
                        </span>
                      </div>
                      <div className="relative">
                        <div className="w-full h-4 bg-stone-200 rounded-full overflow-hidden shadow-inner">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-full shadow-lg transition-all duration-1000 ease-out relative"
                            style={{ width: `${milestone.progress}%` }}
                          >
                            <div className="absolute inset-0 bg-white/20 rounded-full"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Engage & Explore */}
        <div className="group">
          <div className="bg-gradient-to-br from-white/90 to-emerald-50/90 backdrop-blur-sm rounded-3xl shadow-2xl border-2 border-emerald-200/50 hover:border-emerald-300/80 transition-all duration-500 hover:scale-[1.01] hover:shadow-emerald-200/50 hover:shadow-3xl overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-teal-500/5"></div>
            <div className="absolute top-0 left-1/2 w-32 h-32 bg-gradient-to-br from-emerald-300/20 to-teal-300/20 rounded-full blur-xl transform -translate-x-1/2"></div>
            
            <div className="relative p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl shadow-lg">
                  <Gamepad2 className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-stone-700">Engage & Explore</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Enhanced Mini Games */}
                <div className="space-y-6">
                  <h4 className="font-bold text-xl text-stone-700 mb-4">Mini Games</h4>
                  
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-100/80 to-teal-100/80 border-2 border-emerald-200/50 hover:border-emerald-300/80 transition-all duration-300 hover:scale-105 hover:shadow-xl group/game">
                    <h5 className="font-bold mb-3 text-stone-700 text-lg">Color Cascade</h5>
                    <p className="text-stone-600 mb-4 leading-relaxed">
                      Match the falling colors to clear the board and earn bonus points!
                    </p>
                    <button className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-2xl shadow-lg border-2 border-white/20 hover:shadow-xl hover:scale-105 transition-all duration-300 group-hover/game:bg-gradient-to-r group-hover/game:from-emerald-600 group-hover/game:to-teal-600">
                      Play Now
                    </button>
                  </div>
                  
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-100/80 to-orange-100/80 border-2 border-amber-200/50 hover:border-amber-300/80 transition-all duration-300 hover:scale-105 hover:shadow-xl group/game">
                    <h5 className="font-bold mb-3 text-stone-700 text-lg">Logic Labyrinth</h5>
                    <p className="text-stone-600 mb-4 leading-relaxed">
                      Navigate through complex puzzles to unlock hidden treasures.
                    </p>
                    <button className="w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-2xl shadow-lg border-2 border-white/20 hover:shadow-xl hover:scale-105 transition-all duration-300 group-hover/game:bg-gradient-to-r group-hover/game:from-amber-600 group-hover/game:to-orange-600">
                      Start Challenge
                    </button>
                  </div>
                </div>

                {/* Enhanced Poll */}
                <div className="md:col-span-2">
                  <h4 className="font-bold text-xl text-stone-700 mb-4">Community Poll</h4>
                  <div className="p-6 rounded-2xl border-2 border-purple-200/50 bg-gradient-to-br from-purple-50/80 to-pink-50/80 hover:border-purple-300/80 transition-all duration-300 hover:shadow-xl">
                    <h5 className="font-bold mb-6 text-stone-700 text-lg">What kind of new rewards would you like to see?</h5>
                    <div className="space-y-4 mb-6">
                      {pollOptions.map((option, index) => (
                        <div key={index} className="flex items-center space-x-3 group/option">
                          <div className="relative">
                            <input 
                              type="radio" 
                              name="poll" 
                              value={option} 
                              id={`option-${index}`}
                              checked={selectedPoll === option}
                              onChange={(e) => setSelectedPoll(e.target.value)}
                              className="w-5 h-5 text-purple-500 border-2 border-stone-300 focus:ring-purple-500 focus:ring-2"
                            />
                          </div>
                          <label 
                            htmlFor={`option-${index}`} 
                            className="text-stone-700 cursor-pointer group-hover/option:text-purple-600 transition-colors duration-200 flex-1 py-2 px-3 rounded-lg hover:bg-white/50"
                          >
                            {option}
                          </label>
                        </div>
                      ))}
                    </div>
                    <button 
                      className={`w-full py-4 px-6 font-bold rounded-2xl border-2 shadow-lg transition-all duration-300 ${
                        selectedPoll 
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-white/20 hover:scale-105 hover:shadow-xl' 
                          : 'bg-stone-200/80 text-stone-400 border-stone-300/50 cursor-not-allowed'
                      }`}
                      disabled={!selectedPoll}
                    >
                      Vote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GamificationHub;