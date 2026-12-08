/* Indelevel Studios — Error boundary
 *
 * Um erro dentro de uma seção (por exemplo, o WebGL do fundo do hero indisponível
 * no navegador) não pode derrubar a página inteira. Sem boundary, o React 18
 * desmonta a árvore toda e sobra só o fundo escuro do body (IND-907).
 */

class SafeBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error('[SafeBoundary] ' + (this.props.name || 'seção') + ' não renderizou:', error);
  }

  render() {
    if (this.state.failed) return this.props.fallback || null;
    return this.props.children;
  }
}

window.SafeBoundary = SafeBoundary;
