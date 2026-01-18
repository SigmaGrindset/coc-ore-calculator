const SettingsCard = ({ heading, children }) => {
  return (
    <div className="px-8 py-8 border-t-1 border-t-white/8">
      <h1 className="font-medium text-lg mb-4">{heading}</h1>
      {children}
    </div>
  );
}

export default SettingsCard;
