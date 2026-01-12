import React from 'react';

// مكون ترحيبي لعرض اسم الطالب والجامعة
const Welcome = ({ name, university }) => {
  return (
    <div style={{ backgroundColor: '#f0f2f5', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
      <h2>Welcome to my Tutorial!</h2>
      <p><strong>Presenter:</strong> {name}</p>
      <p><strong>Institution:</strong> {university}</p>
    </div>
  );
};

export default Welcome;