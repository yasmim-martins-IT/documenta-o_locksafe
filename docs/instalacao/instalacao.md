---
id: instal
title: Tutoriais de instalação
sidebar_label: Instalação
---


---


# ----------------- Instalação do Sistema ----------------------

Siga os passos abaixo para configurar o ambiente:

1. Clone o repositório:
   ```bash
    git clone https://github.com/Renangr55/GerenciadorTCC.git
   ```     

após a clonagem do repositório acesse o diretório :
`C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Back`  

2. No terminal crie o ambiente virtual e o configure
    ```cmd
    python -m venv venv 

    venv/scripts/activate

    pip install -r requirements.txt
    ```
    * Não feche o terminal 


após a configuração do ambiente virtual acesse o diretorio  :
`C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Front`  

3. Em outro terminal rode o seguinte comando :
    ```cmd
   npm install
    ```
    
4. Quando estiver acessando os scripts referentes a trava eletronica localizados em `C:\{SEU_CAMINHO_AQUI}\GerenciadorTCC\Arduino\LockSafe\TravaConectada`
    Baixe em sua IDE as bibliotecas:


    * ArduinoJson
    * ESP8266HTTPClient
    * ESP8266WiFi
