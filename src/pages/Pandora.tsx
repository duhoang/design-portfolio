import CaseStudy from '../components/CaseStudy';
import CellImage from '../components/CellImage';
import Cta from '../components/Cta';

export default function Pandora() {
  return (
    <CaseStudy>
      <div className="text">
        <h1>
          <span className="pandora" />
        </h1>
        <p>
          Project Pandora is a collaboration between Unity and Google on a browser-based AI
          game engine for the Google Playground gaming ecosystem.
        </p>
      </div>
      <div className="grid single">
        <div className="cell">
          <CellImage src="/img/pandora-1.png" />
        </div>
      </div>
      <div className="text">
        <p>
          As the lead designer on the Unity side, I was brought on to design the AI
          workflows for game creation. The goal is to reimagine and reinvent the Unity
          game engine for the age of AI.
        </p>
      </div>
      <div className="grid double">
        <div className="cell">
          <CellImage src="/img/pandora-2.png" />
        </div>
        <div className="cell" style={{ display: 'flex', alignItems: 'center' }}>
          <CellImage src="/img/pandora-3.png" />
        </div>
        <div className="cell">
          <CellImage src="/img/pandora-4.png" />
        </div>
        <div className="cell">
          <CellImage src="/img/pandora-5.png" />
        </div>
      </div>
      <div className="bottom-block links">
        <Cta to="/work/unity-xr">Next</Cta>
      </div>
    </CaseStudy>
  );
}
