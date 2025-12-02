# Tutorial de uso 

---

# ------ Tutorial de uso da Aplicação --------
Segue abaixo o tutorial com passo a passo para rodar a aplicação localmente

## Instalação das dependências
Para a instalação das dependencias acesse a página da documentação dedicada ao tutorial passo a passo de forma mais aprofundado , se encontra no sumário ao lado com o nome "instalacao"

## Rodando o Back-End (API FASTAPI)
Para ativar o Back-end você deve estar dentro do diretório `C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Back` com o seu ambiente virtual ativado e **todas as dependências instaladas**

No terminal da sua IDE ou no cmd do próprio computador cole o seguinte comando
```
uvicorn main:app 
```

## Rodando o servidor (Modulo IOT)
Para ativar o servidor você deve estar dentro do diretório `C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Back` com o seu ambiente virtual ativado e **todas as dependências instaladas**

Após abra outro terminal da sua IDE ou no cmd do próprio computador cole o seguinte comando
```
uvicorn main:app --host 0.0.0.0 --port 8000
```

**Atenção** : A primeira vez que você vai ativar o servidor na sua máquina será nescessário alterar as seguintes configurações.

No diretorio `C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Back\api\v1\routes\webServeresp.py` **Insira o IP da sua rede** em `URL_ALVO = "{IP_DA_SUA_REDE}"`

No diretorio `C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Arduino\LockSafe\TravaConectada` dentro do arquivo do arduino IDE **Insira o mesmo IP da rede** nos seguinte lugar `const char* baseServerUrl = "http://{IP_DA_SUA_REDE}:8000/servidor/trava";`

## Rodando o Front-End (Interface Web)
Após no diretório `C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Front` e com **todas as dependências instaladas**

Após abra outro terminal da sua IDE ou no cmd do próprio computador cole o seguinte comando
```
npm run dev
```
---
