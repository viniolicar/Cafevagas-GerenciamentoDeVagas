# ☕ CafeVagas

Sistema web desenvolvido como Trabalho de Conclusão de Curso (TCC), com o objetivo de conectar empresas (PJ) e candidatos (PF) em um ambiente simples e funcional para divulgação e candidatura de vagas.

---

## 🚀 Funcionalidades

### 👤 Para Pessoa Física (PF)

* Cadastro de usuário
* Login no sistema
* Visualização de vagas disponíveis
* Candidatura em vagas

### 🏢 Para Pessoa Jurídica (PJ)

* Cadastro de empresa
* Login no sistema
* Criação de anúncios de vagas
* Gerenciamento de vagas publicadas

---

## 🧠 Tecnologias Utilizadas

* **Frontend:** HTML, CSS, JavaScript
* **Backend:** PHP
* **Banco de Dados:** MySQL (MariaDB)
* **Servidor Local:** XAMPP

---

## 🗂️ Estrutura do Projeto

```
tcc/
├── html/        # Páginas HTML (frontend)
├── php/         # Scripts PHP (backend)
├── css/         # Estilos
├── js/          # Scripts JavaScript
```

---

## 🗄️ Banco de Dados

O sistema utiliza o banco `db_sistema`, com as seguintes tabelas principais:

* `usuario` → Armazena login e tipo (PF ou PJ)
* `pessoa_fisica` → Dados dos candidatos
* `pessoa_juridica` → Dados das empresas
* `anuncio_vaga` → Vagas cadastradas
* `candidatura` → Relacionamento entre candidatos e vagas
* `socio_majoritario` → Dados adicionais de empresas

---

## ⚙️ Como Executar o Projeto

1. Instale o XAMPP
2. Inicie o **Apache** e o **MySQL**
3. Coloque o projeto dentro da pasta:

   ```
   C:\xampp\htdocs\tcc
   ```
4. Importe o banco de dados no phpMyAdmin
5. Acesse no navegador:

   ```
   http://localhost/tcc/html/
   ```

---

## 🔐 Sistema de Usuários

O sistema utiliza uma tabela única de usuários com diferenciação por tipo:

* `PF` → Pessoa Física (candidato)
* `PJ` → Pessoa Jurídica (empresa)

Após o login, o usuário é redirecionado de acordo com seu tipo.

---

## 📌 Melhorias Futuras

* Sistema de upload de currículo
* Filtros de busca de vagas
* Painel administrativo
* Notificações de candidatura
* Interface mais moderna (UI/UX)

---

## 👨‍💻 Autor

Projeto desenvolvido por Vinícius de Oliveira Carvalho como parte do TCC do curso de Desenvolvimento de Sistemas.

---

## 📄 Licença

Este projeto é apenas para fins educacionais.
