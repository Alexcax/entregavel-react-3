# Entregável React 3

Alexsander Costa

## Reflexão

Mudar o array com `push` preserva sua referência e altera inclusive dados das renderizações anteriores. O React pode ignorar a atualização quando recebe a mesma referência. O spread em `[...carrinho, item]` cria um novo array e preserva o anterior. A cópia é rasa, então objetos internos que mudam também precisam ser copiados.
