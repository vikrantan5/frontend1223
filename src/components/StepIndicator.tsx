interface StepIndicatorProps {
  currentStep: number;
}

const StepIndicator = ({ currentStep }: StepIndicatorProps) => {
  const steps = [
    { number: 1, title: "Create Avatar", description: "Body measurements & face capture" },
    { number: 2, title: "Try On", description: "Select and preview outfits" }
  ];

  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center">
            <div 
              className={`step-indicator ${
                currentStep >= step.number ? 'step-active' : 'step-inactive'
              }`}
            >
              <span className="text-sm font-semibold">{step.number}</span>
            </div>
            <div className="mt-2 text-center">
              <p className={`text-sm font-medium ${
                currentStep >= step.number ? 'text-primary' : 'text-muted-foreground'
              }`}>
                {step.title}
              </p>
              <p className="text-xs text-muted-foreground">{step.description}</p>
            </div>
          </div>
          {index < steps.length - 1 && (
            <div 
              className={`w-16 h-0.5 mx-4 mt-[-40px] ${
                currentStep > step.number ? 'bg-primary' : 'bg-border'
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;