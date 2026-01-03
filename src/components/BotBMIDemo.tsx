import { useState, useEffect } from 'react';
import { PageId } from '../App';
import { X, Calculator, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { Button } from './ui/button';

interface BotBMIDemoProps {
  onNavigate: (page: PageId) => void;
}

export function BotBMIDemo({ onNavigate }: BotBMIDemoProps) {
  const [height, setHeight] = useState('125');
  const [weight, setWeight] = useState('23');
  const [bmi, setBMI] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [showMealPlan, setShowMealPlan] = useState(false);

  const downloadMealPlan = () => {
    try {
        const doc = new jsPDF();
        
        // Header
        doc.setFillColor(66, 133, 244);
        doc.rect(0, 0, 210, 40, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(22);
        doc.text('BMI & Meal Plan Report', 105, 25, { align: 'center' });
        
        // BMI Results
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(14);
        doc.text(`Height: ${height} cm`, 20, 60);
        doc.text(`Weight: ${weight} kg`, 100, 60);
        
        doc.setFontSize(16);
        doc.setTextColor(66, 133, 244);
        doc.text(`BMI: ${bmi}`, 20, 80);
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text(`Interpretation: ${interpretation}`, 20, 90);
        
        // Meal Plan
        doc.setFontSize(18);
        doc.setTextColor(66, 133, 244);
        doc.text('Recommended Meal Plan', 20, 110);
        doc.line(20, 115, 190, 115);
        
        let y = 130;
        
        const addDay = (day: string, meals: string[]) => {
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.text(day, 20, y);
        y += 10;
        
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
        meals.forEach(meal => {
            doc.text(`• ${meal}`, 25, y);
            y += 8;
        });
        y += 5;
        };
        
        addDay('Day 1', [
        'Breakfast: Poha with vegetables, milk',
        'Lunch: Roti, dal, rice, seasonal vegetable',
        'Snack: Banana, nuts',
        'Dinner: Khichdi with curd'
        ]);
        
        addDay('Day 2', [
        'Breakfast: Idli with sambar, milk',
        'Lunch: Paratha, paneer curry, curd',
        'Snack: Apple, roasted chana',
        'Dinner: Vegetable pulao with raita'
        ]);
        
        addDay('Day 3', [
        'Breakfast: Upma with vegetables, milk',
        'Lunch: Rice, sambar, vegetable sabzi',
        'Snack: Orange, sprouts',
        'Dinner: Roti, dal tadka, salad'
        ]);
        
        // Note
        y += 10;
        doc.setTextColor(100, 100, 100);
        doc.setFontSize(10);
        doc.text('Note: Ensure adequate water intake (6-8 glasses/day) and encourage outdoor play.', 20, y);
        
        doc.save('BMI_Meal_Plan.pdf');
    } catch (err) {
        console.error("PDF Generation Error", err);
        alert("Failed to generate PDF");
    }
  };

  useEffect(() => {
    if (height && weight) {
      const heightM = parseFloat(height) / 100;
      const weightKg = parseFloat(weight);
      const calculatedBMI = (weightKg / (heightM * heightM)).toFixed(1);
      setBMI(calculatedBMI);

      const bmiValue = parseFloat(calculatedBMI);
      if (bmiValue < 13) {
        setInterpretation('Underweight — Needs nutritional support');
      } else if (bmiValue >= 13 && bmiValue < 17) {
        setInterpretation('Healthy weight — Continue balanced diet');
      } else if (bmiValue >= 17 && bmiValue < 20) {
        setInterpretation('Overweight — Increase physical activity');
      } else {
        setInterpretation('Needs assessment — Consult nutritionist');
      }
      setShowMealPlan(true);
    }
  }, [height, weight]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <div>
            <h2 className="text-gray-900">BMI & Nutrition Bot</h2>
            <p className="text-gray-600 text-sm mt-1">Calculate BMI and get meal suggestions</p>
          </div>
          <button
            onClick={() => onNavigate('bots_hub')}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Input Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-4">
              <Calculator className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="text-blue-900">BMI Calculator</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-blue-800 mb-2 text-sm">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="125"
                />
              </div>
              <div>
                <label className="block text-blue-800 mb-2 text-sm">Weight (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="23"
                />
              </div>
            </div>
          </div>

          {/* Results */}
          {bmi && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <h3 className="text-green-900 mb-2">Results</h3>
              <p className="text-green-800">
                <strong>BMI:</strong> {bmi}
              </p>
              <p className="text-green-800">
                <strong>Interpretation:</strong> {interpretation}
              </p>
            </div>
          )}

          {/* Meal Plan */}
          {showMealPlan && (
            <div className="border rounded-lg p-4">
              <h3 className="text-gray-900 mb-4">3-Day Meal Plan (Indian School-Friendly)</h3>
              
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-900 mb-2"><strong>Day 1</strong></p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• <strong>Breakfast:</strong> Poha with vegetables, milk</li>
                    <li>• <strong>Lunch:</strong> Roti, dal, rice, seasonal vegetable</li>
                    <li>• <strong>Snack:</strong> Banana, nuts</li>
                    <li>• <strong>Dinner:</strong> Khichdi with curd</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-900 mb-2"><strong>Day 2</strong></p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• <strong>Breakfast:</strong> Idli with sambar, milk</li>
                    <li>• <strong>Lunch:</strong> Paratha, paneer curry, curd</li>
                    <li>• <strong>Snack:</strong> Apple, roasted chana</li>
                    <li>• <strong>Dinner:</strong> Vegetable pulao with raita</li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-gray-900 mb-2"><strong>Day 3</strong></p>
                  <ul className="text-gray-700 text-sm space-y-1">
                    <li>• <strong>Breakfast:</strong> Upma with vegetables, milk</li>
                    <li>• <strong>Lunch:</strong> Rice, sambar, vegetable sabzi</li>
                    <li>• <strong>Snack:</strong> Orange, sprouts</li>
                    <li>• <strong>Dinner:</strong> Roti, dal tadka, salad</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-yellow-800 text-sm">
                  <strong>Note:</strong> Ensure adequate water intake (6-8 glasses/day) and encourage 
                  outdoor play for at least 1 hour daily.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t bg-gray-50 flex gap-3">
          <Button 
            onClick={downloadMealPlan}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Meal Plan PDF
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate('bots_hub')}
            className="text-gray-700 hover:bg-gray-100"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
