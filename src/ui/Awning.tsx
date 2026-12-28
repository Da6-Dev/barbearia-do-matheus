/** O contorno vai em uma camada só dele: no arco, cada letra cobriria a vizinha. */
function SignText({ className }: { className: string }) {
  return (
    <g className={className}>
      <text fontSize="66">
        <textPath href="#arco" startOffset="50%" textLength="400">
          BARBEARIA
        </textPath>
      </text>
      <text x="260" y="120" fontSize="30">
        DO
      </text>
      <text x="260" y="184" fontSize="66" textLength="380">
        MATHEUS
      </text>
    </g>
  );
}

/** O toldo da fachada. O contorno claro do nome imita o adesivo recortado do toldo real. */
export function Awning() {
  return (
    <div className="awning" aria-hidden="true">
      <div className="awning-roof" />
      <div className="awning-front" />
      <div className="awning-valance" />
      <svg className="awning-sign" viewBox="0 0 520 210" focusable="false">
        <title>Barbearia do Matheus</title>
        <defs>
          <path id="arco" d="M 40 96 Q 260 44 480 96" />
        </defs>
        <SignText className="awning-outline" />
        <SignText className="awning-word" />
      </svg>
    </div>
  );
}
