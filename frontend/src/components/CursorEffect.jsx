import { useFluidCursor } from '../hooks/useFluidCursor';
import '../styles/cursor.css';

export default function CursorEffect() {
  useFluidCursor();

  return (
    <>
      <canvas className="fluid" id="fluid" aria-hidden="true"></canvas>
      <div className="fcr" id="fcr" aria-hidden="true"><i></i></div>
      <div className="fcd" id="fcd" aria-hidden="true"></div>
    </>
  );
}
