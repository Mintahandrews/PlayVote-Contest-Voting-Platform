import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  Star, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Award,
  Tag
} from 'lucide-react';
import { VotePackage as VotePackageModel } from '../../data/paymentModels';

// Create a modified version of VotePackage that doesn't require contestId
type VotePackage = Omit<VotePackageModel, 'contestId'> & { contestId?: string };

interface VotePackagesProps {
  packages: VotePackage[];
  onSelectPackage: (pkg: VotePackage) => void;
  selectedPackageId?: string;
  contestName?: string;
  contestantName?: string;
  // Added missing props
  votePackages: VotePackage[];
  onAddToCart: (pkg: VotePackage, quantity: number) => void;
}

const VotePackages: React.FC<VotePackagesProps> = ({ 
  votePackages, 
  onAddToCart,
  contestName,
  contestantName
}) => {
  const [selectedQuantities, setSelectedQuantities] = useState<Record<string, number>>(
    votePackages.reduce((acc: Record<string, number>, pkg: VotePackage) => ({ ...acc, [pkg.id]: 1 }), {})
  );

  const handleQuantityChange = (packageId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    // Check if there's a max purchase limit
    const pkg = votePackages.find((p: VotePackage) => p.id === packageId);
    if (pkg?.maxPurchaseLimit && newQuantity > pkg.maxPurchaseLimit) return;
    
    setSelectedQuantities({
      ...selectedQuantities,
      [packageId]: newQuantity
    });
  };

  const handleAddToCart = (packageId: string) => {
    const pkg = votePackages.find((p: VotePackage) => p.id === packageId);
    if (pkg) {
      onAddToCart(pkg, selectedQuantities[packageId]);
    }
  };

  const calculateTotalVotes = (pkg: VotePackage, quantity: number) => {
    const baseVotes = pkg.voteCount * quantity;
    const bonusVotes = (pkg.bonusVotes || 0) * quantity;
    return baseVotes + bonusVotes;
  };

  const calculateTotalPrice = (pkg: VotePackage, quantity: number) => {
    return (pkg.price * quantity).toFixed(2);
  };

  return (
    <div className="space-y-6">
      {contestName && contestantName && (
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <h3 className="text-lg font-semibold text-gray-800">
            Voting for: <span className="text-amber-700">{contestantName}</span>
          </h3>
          <p className="text-sm text-gray-600">
            in <span className="font-medium">{contestName}</span>
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {votePackages.map((pkg: VotePackage) => (
          <motion.div
            key={pkg.id}
            whileHover={{ y: -5 }}
            className={`border rounded-lg overflow-hidden ${
              pkg.isPopular 
                ? 'border-amber-500 shadow-md' 
                : pkg.isBestValue
                  ? 'border-green-500 shadow-md'
                  : 'border-gray-200'
            }`}
          >
            {/* Package Header */}
            {(pkg.isPopular || pkg.isBestValue) && (
              <div className={`${
                pkg.isPopular ? 'bg-amber-500' : 'bg-green-500'
              } text-white text-center py-1 text-xs font-medium`}>
                {pkg.isPopular ? 'MOST POPULAR' : 'BEST VALUE'}
              </div>
            )}
            
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900">{pkg.name}</h3>
              <p className="text-sm text-gray-600 mt-1">{pkg.description}</p>
              
              <div className="mt-4 flex items-baseline">
                <span className="text-2xl font-bold text-gray-900">${pkg.price.toFixed(2)}</span>
              </div>
              
              <div className="mt-4 space-y-3">
                <div className="flex items-center">
                  <Check size={16} className="text-green-500 mr-2" />
                  <span className="text-sm text-gray-700">
                    <span className="font-semibold">{pkg.voteCount}</span> votes
                  </span>
                </div>
                
                {pkg.bonusVotes && pkg.bonusVotes > 0 && (
                  <div className="flex items-center">
                    <Star size={16} className="text-amber-500 mr-2" />
                    <span className="text-sm text-gray-700">
                      <span className="font-semibold text-amber-600">+{pkg.bonusVotes}</span> bonus votes
                    </span>
                  </div>
                )}
                
                <div className="flex items-center">
                  <Tag size={16} className="text-blue-500 mr-2" />
                  <span className="text-sm text-gray-700">
                    ${(pkg.price / pkg.voteCount).toFixed(2)} per vote
                  </span>
                </div>
              </div>
              
              {/* Quantity Selector */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center">
                  <button
                    onClick={() => handleQuantityChange(pkg.id, selectedQuantities[pkg.id] - 1)}
                    className="p-2 border border-gray-300 rounded-l-md hover:bg-gray-100"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={pkg.maxPurchaseLimit}
                    value={selectedQuantities[pkg.id]}
                    onChange={(e) => handleQuantityChange(pkg.id, parseInt(e.target.value) || 1)}
                    className="p-2 w-16 text-center border-t border-b border-gray-300 focus:outline-none"
                  />
                  <button
                    onClick={() => handleQuantityChange(pkg.id, selectedQuantities[pkg.id] + 1)}
                    className="p-2 border border-gray-300 rounded-r-md hover:bg-gray-100"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              
              {/* Total */}
              <div className="mt-4 bg-gray-50 p-3 rounded-md">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600">Total votes:</p>
                    <p className="font-bold text-gray-900">
                      {calculateTotalVotes(pkg, selectedQuantities[pkg.id])}
                      {pkg.bonusVotes && pkg.bonusVotes > 0 && (
                        <span className="text-xs font-normal text-amber-600 ml-1">
                          (includes {pkg.bonusVotes * selectedQuantities[pkg.id]} bonus)
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Total price:</p>
                    <p className="font-bold text-gray-900">
                      ${calculateTotalPrice(pkg, selectedQuantities[pkg.id])}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Add to Cart Button */}
              <div className="mt-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAddToCart(pkg.id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-md hover:bg-amber-600"
                >
                  <ShoppingCart size={18} />
                  <span>Add to Cart</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 flex items-start">
        <Award size={20} className="text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-medium text-blue-800">Support your favorite contestant!</h4>
          <p className="text-sm text-blue-700 mt-1">
            Your votes directly support contestants in this competition. The more votes a contestant receives, the better their chances of winning!
          </p>
        </div>
      </div>
    </div>
  );
};

export default VotePackages;
