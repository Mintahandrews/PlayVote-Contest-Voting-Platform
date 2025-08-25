import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';
import apiService from '../services/ApiService';
import VotePackages from '../components/payment/VotePackages';
import ShoppingCartComponent from '../components/payment/ShoppingCartComponent';

// Import the VotePackage interface from paymentModels.ts
import { VotePackage } from '../data/paymentModels';

// Create a modified version of VotePackage that matches the component's expectations
type VotePackageType = Omit<VotePackage, 'contestId'> & {
  contestId: string;
  savePercentage?: number;
  features?: string[];
}

export default function VotePackagesPage() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  
  const [packages, setPackages] = useState<VotePackageType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<VotePackage | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  useEffect(() => {
    const fetchVotePackages = async () => {
      try {
        const packagesData = await apiService.getVotePackages();
        setPackages(packagesData);
      } catch (error) {
        console.error('Failed to fetch vote packages:', error);
        toast.error('Failed to load vote packages');
        
        // Fallback to mock data if API fails
        const packages: VotePackageType[] = [
          {
            id: '1',
            name: 'Basic',
            voteCount: 50,
            price: 4.99,
            description: 'Great starter package for casual voting',
            isPopular: false,
            features: ['50 votes', 'No expiration'],
            contestId: 'all'
          },
          {
            id: '2',
            name: 'Standard',
            voteCount: 150,
            price: 9.99,
            description: 'Most popular package for active voters',
            isPopular: true,
            features: ['150 votes', 'No expiration', 'Priority support'],
            contestId: 'all'
          },
          {
            id: '3',
            name: 'Premium',
            voteCount: 500,
            price: 19.99,
            description: 'For serious contest enthusiasts',
            isPopular: true,
            features: ['500 votes', 'No expiration', 'VIP support'],
            contestId: 'all',
            savePercentage: 20,
          },
          {
            id: '4',
            name: 'Ultimate',
            voteCount: 1500,
            price: 49.99,
            description: 'For the most passionate supporters',
            isPopular: false,
            features: ['1500 votes', 'No expiration', 'VIP support', 'Exclusive badge', 'Early access to features'],
            contestId: 'all'
          },
        ];
        setPackages(packages);
      } finally {
        setLoading(false);
      }
    };
    
    fetchVotePackages();
  }, []);
  
  const handleSelectPackage = (pkg: VotePackage) => {
    setSelectedPackage(pkg);
    setQuantity(1);
  };
  
  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(Math.max(1, newQuantity));
  };
  
  const handleCheckout = async () => {
    if (!selectedPackage) return;
    
    if (!user) {
      navigate('/auth/login', { state: { returnTo: '/vote-packages' } });
      return;
    }
    
    setIsProcessing(true);
    
    try {
      await apiService.createPaymentIntent(selectedPackage.id, quantity);
      
      // In a real implementation, you would use Stripe.js to confirm the payment
      // For this example, we'll simulate a successful payment
      
      // Simulate payment confirmation
      setTimeout(() => {
        // Update user's vote balance
        const newVoteBalance = (user.voteBalance || 0) + selectedPackage.voteCount * quantity;
        updateUser({ voteBalance: newVoteBalance });
        
        toast.success(`Successfully purchased ${quantity} ${selectedPackage.name} package(s)!`);
        setSelectedPackage(null);
        setQuantity(1);
        setIsProcessing(false);
      }, 2000);
      
    } catch (error) {
      console.error('Failed to process payment:', error);
      toast.error('Payment processing failed');
      setIsProcessing(false);
    }
  };
  
  const handleClearCart = () => {
    setSelectedPackage(null);
    setQuantity(1);
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 rounded-full border-t-2 border-b-2 border-blue-600 animate-spin"></div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Vote Packages</h1>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Purchase vote packages to support your favorite contestants in contests. The more votes you have, the more impact you can make!
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Vote Packages */}
          <div className="lg:w-2/3">
            <VotePackages 
              packages={packages} 
              onSelectPackage={(pkg) => handleSelectPackage(pkg as VotePackageType)} 
              selectedPackageId={selectedPackage?.id}
              votePackages={packages}
              onAddToCart={(pkg, quantity) => {
                handleSelectPackage(pkg as VotePackageType);
                setQuantity(quantity);
              }}
            />
          </div>
          
          {/* Shopping Cart */}
          <div className="lg:w-1/3">
            <ShoppingCartComponent
              selectedPackage={selectedPackage}
              quantity={quantity}
              onQuantityChange={handleQuantityChange}
              onCheckout={handleCheckout}
              onClearCart={handleClearCart}
              isProcessing={isProcessing}
              currentVoteBalance={user?.voteBalance || 0}
              cart={{
                id: 'cart-1',
                userId: user?.id || 'guest',
                items: selectedPackage ? [{
                  id: `item-${Date.now()}`,
                  votePackageId: selectedPackage.id,
                  contestId: selectedPackage.contestId || '',
                  contestantId: '',
                  quantity: quantity,
                  unitPrice: selectedPackage.price,
                  totalPrice: selectedPackage.price * quantity,
                  bonusVotes: selectedPackage.bonusVotes || 0,
                  voteCount: selectedPackage.voteCount || 0
                }] : [],
                subtotal: selectedPackage ? selectedPackage.price * quantity : 0,
                discountAmount: 0,
                total: selectedPackage ? selectedPackage.price * quantity : 0,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              }}
              onUpdateQuantity={(itemId, newQuantity) => handleQuantityChange(newQuantity)}
              onRemoveItem={() => handleClearCart()}
              onApplyPromoCode={() => {}}
              onRemovePromoCode={() => {}}
              contestNames={{}}
              contestantNames={{}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
