# 🧮 Calculadora IA

Uma calculadora moderna e responsiva desenvolvida com **TypeScript**, HTML5 e CSS3, com uma interface visual inspirada na calculadora do Windows 11.

## ✨ Características

- **Interface Limpa**: Design moderno com gradiente e animações suaves
- **TypeScript**: Código totalmente tipado e seguro
- **Responsivo**: Funciona perfeitamente em dispositivos móveis e desktop
- **Suporte a Teclado**: Use números, operadores e Enter para calcular
- **Operações Completas**: Adição, subtração, multiplicação, divisão, percentual
- **Funções Especiais**: 
  - CEL (Limpar)
  - ← (Deletar último dígito)
  - +/- (Alternar sinal)
  - % (Percentual)

## 🚀 Como Usar

### Pré-requisitos
- Node.js 14+ instalado
- npm ou yarn

### Instalação

```bash
# Instalar dependências
npm install

# Compilar TypeScript em modo observador
npm run dev

# Ou compilar uma única vez
npm run build
```

### Executar

1. Abra o arquivo `index.html` no navegador
2. Ou use a extensão Live Server do VS Code

## ⌨️ Atalhos do Teclado

| Tecla | Ação |
|-------|------|
| `0-9` | Dígitos |
| `+` `-` `*` `/` | Operações |
| `Enter` ou `=` | Calcular |
| `Backspace` | Deletar |
| `Escape` | Limpar tudo |
| `.` | Ponto decimal |

## 📁 Estrutura do Projeto

```
CalculadoraIA/
├── index.html           # Página principal
├── package.json         # Configuração do Node.js
├── tsconfig.json        # Configuração do TypeScript
├── src/
│   ├── app.ts          # Lógica da calculadora (TypeScript)
│   └── style.css       # Estilo visual
└── dist/               # Código compilado (gerado automaticamente)
    └── app.js
```

## 🎨 Customização

### Alterar Cores

Edite `src/style.css` e modifique o gradiente:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adicionar Novas Operações

Em `src/app.ts`, adicione novas operações no método `calculate()`:

```typescript
case "operacao":
  result = operacao(this.previousValue, current);
  break;
```

## 📱 Compatibilidade

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Licença

Projeto livre para uso e modificação.

---

**Desenvolvido com ❤️ usando TypeScript**

### 👥 Autores
- **Ricardo Nunes** - Co-autor
