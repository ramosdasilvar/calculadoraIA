/**
 * Calculadora com TypeScript
 * Interface visual semelhante à calculadora do Windows 11
 */

class Calculator {
  private display: HTMLElement;
  private previousValue: number | null = null;
  private currentValue: string = "0";
  private operation: string | null = null;
  private shouldResetDisplay: boolean = false;

  constructor() {
    this.display = document.getElementById("display") as HTMLElement;
    this.initializeEventListeners();
    this.updateDisplay();
  }

  private initializeEventListeners(): void {
    // Botões de números
    const numberButtons = document.querySelectorAll(".btn-number");
    numberButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const value = (button as HTMLElement).textContent;
        if (value) this.appendNumber(value);
      });
    });

    // Botões de operação
    const operationButtons = document.querySelectorAll(".btn-operation");
    operationButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const op = (button as HTMLElement).dataset.operation;
        if (op) this.setOperation(op);
      });
    });

    // Botão de igual
    const equalButton = document.getElementById("btn-equal");
    if (equalButton) {
      equalButton.addEventListener("click", () => this.calculate());
    }

    // Botão de limpar
    const clearButton = document.getElementById("btn-clear");
    if (clearButton) {
      clearButton.addEventListener("click", () => this.clear());
    }

    // Botão de deletar
    const deleteButton = document.getElementById("btn-delete");
    if (deleteButton) {
      deleteButton.addEventListener("click", () => this.delete());
    }

    // Botão de ponto decimal
    const decimalButton = document.getElementById("btn-decimal");
    if (decimalButton) {
      decimalButton.addEventListener("click", () => this.appendDecimal());
    }

    // Botão de negativo/positivo
    const toggleSignButton = document.getElementById("btn-toggle-sign");
    if (toggleSignButton) {
      toggleSignButton.addEventListener("click", () => this.toggleSign());
    }

    // Botão de percentual
    const percentButton = document.getElementById("btn-percent");
    if (percentButton) {
      percentButton.addEventListener("click", () => this.calculatePercent());
    }

    // Teclado
    document.addEventListener("keydown", (e) => this.handleKeyboard(e));
  }

  private appendNumber(num: string): void {
    if (this.shouldResetDisplay) {
      this.currentValue = num;
      this.shouldResetDisplay = false;
    } else {
      if (this.currentValue === "0" && num !== "0") {
        this.currentValue = num;
      } else if (this.currentValue !== "0" || num === "0") {
        this.currentValue += num;
      }
    }
    this.updateDisplay();
  }

  private appendDecimal(): void {
    if (this.shouldResetDisplay) {
      this.currentValue = "0.";
      this.shouldResetDisplay = false;
    } else if (!this.currentValue.includes(".")) {
      this.currentValue += ".";
    }
    this.updateDisplay();
  }

  private setOperation(op: string): void {
    if (this.currentValue !== "") {
      if (this.previousValue === null) {
        this.previousValue = parseFloat(this.currentValue);
      } else if (!this.shouldResetDisplay) {
        this.previousValue = this.calculate() ?? parseFloat(this.currentValue);
      }
    }
    this.operation = op;
    this.shouldResetDisplay = true;
    this.updateDisplay();
  }

  private calculate(): number | null {
    if (this.previousValue === null || this.operation === null) {
      return null;
    }

    const current = parseFloat(this.currentValue);
    let result: number;

    switch (this.operation) {
      case "+":
        result = this.previousValue + current;
        break;
      case "-":
        result = this.previousValue - current;
        break;
      case "*":
        result = this.previousValue * current;
        break;
      case "/":
        result = this.previousValue / current;
        break;
      default:
        return null;
    }

    this.currentValue = result.toString();
    this.previousValue = null;
    this.operation = null;
    this.shouldResetDisplay = true;
    this.updateDisplay();
    return result;
  }

  private calculatePercent(): void {
    const current = parseFloat(this.currentValue);
    if (this.previousValue !== null && this.operation) {
      const result = (this.previousValue * current) / 100;
      this.currentValue = result.toString();
    } else {
      this.currentValue = (current / 100).toString();
    }
    this.updateDisplay();
  }

  private toggleSign(): void {
    const current = parseFloat(this.currentValue);
    this.currentValue = (-current).toString();
    this.updateDisplay();
  }

  private delete(): void {
    if (this.currentValue.length > 1) {
      this.currentValue = this.currentValue.slice(0, -1);
    } else {
      this.currentValue = "0";
    }
    this.updateDisplay();
  }

  private clear(): void {
    this.currentValue = "0";
    this.previousValue = null;
    this.operation = null;
    this.shouldResetDisplay = false;
    this.updateDisplay();
  }

  private updateDisplay(): void {
    let displayText = this.currentValue;
    if (this.display) {
      this.display.textContent = displayText;
    }
  }

  private handleKeyboard(event: KeyboardEvent): void {
    event.preventDefault();

    if (/^\d$/.test(event.key)) {
      this.appendNumber(event.key);
    } else if (event.key === ".") {
      this.appendDecimal();
    } else if (event.key === "+" || event.key === "-") {
      this.setOperation(event.key);
    } else if (event.key === "*") {
      this.setOperation("*");
    } else if (event.key === "/") {
      this.setOperation("/");
    } else if (event.key === "Enter" || event.key === "=") {
      this.calculate();
    } else if (event.key === "Backspace") {
      this.delete();
    } else if (event.key === "Escape") {
      this.clear();
    }
  }
}

// Inicializar a calculadora quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  new Calculator();
});
