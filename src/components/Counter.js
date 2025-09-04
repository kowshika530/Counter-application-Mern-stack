import React, { useState } from 'react';
function Counter() {
  const [count, setCount] = useState(1);
  return (
    <div className="container my-5" style={{ textAlign: 'center', padding: 80}}
>
      <div className="row g-3 align-items-center border rounded p-4 shadow-sm">
        <div className="col-md-3">
          <img
            src="https://m.media-amazon.com/images/I/51liYV8g2DL._UF1000,1000_QL80_.jpg"
            className="img-fluid rounded"
            alt="Minimalist Sunscreen"
            style={{ maxHeight: '120px', width: 'auto' }}
          />
        </div>
        <div className="col-md-6 text-start">
          <h6 className="mb-1">
            Minimalist Sunscreen - SPF 50 PA++++ Lightweight Niacinamide Broad Spectrum SunCreyyam
          </h6>
          <p className="mb-0">50 g</p>
           <del className="text-muted">₹600</del> &nbsp;
          <p className="mb-0 text-success">₹341</p>
        </div>
        <div className="col-md-3 text-center">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
            <button className="btn btn-primary"
              onClick={() => count > 1 && setCount(count - 1)}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid #ccc',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            >
              -
            </button>
            <input
              type="number"
              value={count}
              readOnly
              style={{
                width: '50px',
                textAlign: 'center',
                fontSize: '18px',
                padding: '5px',
              }}
            />
            <button className="btn btn-primary"
              onClick={() => setCount(count + 1)}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px solid #ccc',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            >
              +
            </button>
          </div>
          <button type="button" className="btn btn-warning btn-sm px-4">
            <bold>Place Order</bold>
          </button>
        </div>
      </div>
    </div>
  );
}
export default Counter;
