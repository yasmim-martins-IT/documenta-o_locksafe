---
id: usuario
title: Rotas do usuario
sidebar_label: Usuario
---

---
  ## ------------------------Usuario--------------------------------------
  As rotas abaixo permitem gerenciar os usuários do sistema **Lokasafe**.  
Incluem ações como buscar, atualizar dados, alterar senha, e exclusão (somente administradores).

   

##  Buscar Usuário por ID

**Descrição:**  
Obtém os dados de um usuário específico a partir do seu **ID**..

**URL:** `/usuarios/{usuario_id}`  
**Método:** `POST`

**Authorization:** `Bearer <token>`

**Resposta esperada:**
```json
{
    "id": 1,
  "edv": 12345678,
  "admin": false,
  "aprovado": true
}
```

## Buscar Usuário por EDV (Admin)
**Descrição:**  Retorna os dados de um usuário com base no **EDV**.

**URL:** `/usuarios/admin/por-edv/{edv}`  
**Método:** `GET`


**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
   "id": 3,
  "edv": 98765432,
  "admin": false
}
```

## Atualizar Dados do Próprio Usuário
**Descrição:**  
Permite que o usuário atualize seus próprios dados (como e-mail, nome, etc).

**URL:** `/usuarios/{usuario_id}/editar`  
**Método:** `PUT`


**Authorization:** `Bearer <token>`

**Corpo da Requisição:**
```json
{
  "edv": 11111111,
}
```


**Resposta esperada:**
```json
{
 "mensagem": "Dados atualizados com sucesso.",
  "usuario": {
    "id": 1,
    "edv": 11111111
  }
}
```


## Atualizar Qualquer Usuário (Admin)
**Descrição:**  
Permite que o administrador atualize dados de qualquer usuário.

**URL:** `/usuarios/admin/{usuario_id}/editar`  
**Método:** `PUT`


**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`

**Corpo da Requisição:**
```json
{
  "admin": true
}
```


**Resposta esperada:**
```json
{
 "mensagem": "Usuário atualizado com sucesso pelo administrador.",
  "usuario": {
    "id": 5,
    "admin": true}
}
```


## Alterar Senha
**Descrição:**  
Permite que o usuário altere sua própria senha.

**URL:** `/usuarios/{usuario_id}/alterar-senha`  
**Método:** `PUT`


**Authorization:** `Bearer <token>`


**Corpo da Requisição:**
```json
{
 "nova_senha": "minhasenha123"

}
```


**Resposta esperada:**
```json
{
    "mensagem": "Senha alterada com sucesso!"
}
```


## Alterar EDV
**Descrição:**  
Permite que o usuário altere o próprio EDV (desde que não exista outro com o mesmo valor).

**URL:** `/usuarios/{usuario_id}/alterar-edv`  
**Método:** `PUT`


**Authorization:** `Bearer <token>`


**Corpo da Requisição:**
```json
{
 "novo_edv": 11223344

}
```


**Resposta esperada:**
```json
{
    "mensagem": "EDV alterado com sucesso!",
    "novo_edv": 11223344
}
```

## Deletar Usuário (Admin)
**Descrição:**  
Permite que o administrador remova um usuário do sistema.

**URL:** `/usuarios/admin/{usuario_id}r`  
**Método:** `DELETE`


**Authorization:** `Bearer <token>`
**Acesso** `Somente administradores autentificados`


**Resposta esperada:**
```json
{
 "mensagem": "Usuário deletado com sucesso!"
}
```
