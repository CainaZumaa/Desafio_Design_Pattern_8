# Message Decorator

Aplicação console em TypeScript que permite adicionar melhorias opcionais a mensagens usando o padrão **Decorator**.

## Como usar

```bash
npm install
npm run dev
```

**Comandos:**

- `enviar "sua mensagem"` - Cria uma nova mensagem
- `sair` - Encerra o programa

## Exemplo

```
enviar "Estudar design patterns"
Aplicar timestamp? (s/n) s
Transformar em maiúsculas? (s/n) n
Adicionar prioridade? (s/n) s
Mensagem final: [PRIORIDADE] [14:35:21] Estudar design patterns
```

## Justificativa

O padrão Decorator foi escolhido porque permite:

- **Extensibilidade dinâmica** - Adicionar funcionalidades sem modificar a classe base
- **Composição flexível** - Combinar decoradores em qualquer ordem
- **Princípio Aberto/Fechado** - Aberto para extensão, fechado para modificação

Cada decorador (Timestamp, Uppercase, Priority) envolve a mensagem original e adiciona sua funcionalidade específica, mantendo a interface `Message` consistente.

## Estrutura

```
src/
├── Message.ts                    # Interface e classe base
├── decorators/
│   ├── MessageDecorator.ts       # Classe abstrata base
│   ├── TimestampDecorator.ts     # Adiciona timestamp
│   ├── UppercaseDecorator.ts     # Transforma em maiúsculas
│   └── PriorityDecorator.ts      # Adiciona marcador de prioridade
└── main.ts                       # Programa principal
```

## Scripts

- `npm run dev` - Executa em modo desenvolvimento
- `npm run build` - Compila TypeScript
- `npm start` - Executa versão compilada
