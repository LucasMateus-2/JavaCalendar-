# 📅 Agenda API — Java Spring Boot

API REST de **agenda pessoal** construída com **Java 17 + Spring Boot 3**, projetada para ser simples, testável e fácil de evoluir. Cobre o ciclo completo de eventos: criação, edição, exclusão, visualização por período (dia/semana/mês), busca, filtros, detecção de conflitos e lembretes.

> Projeto desenvolvido como MVP de agenda básica, seguindo sprints incrementais e boas práticas de modelagem de dados.

---

## ✨ Funcionalidades

- ✅ CRUD completo de eventos (título, descrição, local, início, fim, dia inteiro)
- ✅ Validação de dados (intervalo inválido, título vazio, datas inconsistentes)
- ✅ Visualização por **dia, semana e mês**
- ✅ Navegação entre períodos (anterior, próximo, hoje)
- ✅ Busca textual por título, descrição e local
- ✅ Filtros por período e por eventos de dia inteiro
- ✅ Detecção de conflito de horário (aviso, sem bloqueio)
- ✅ Lembretes configuráveis (5 min, 15 min, 1 h, 1 dia antes)
- ✅ Soft delete com possibilidade de recuperação
- ✅ Documentação interativa via Swagger/OpenAPI
- ✅ Migrations versionadas com Flyway

---

## 🛠️ Stack

| Camada        | Tecnologia                                  |
|---------------|---------------------------------------------|
| Linguagem     | Java 17                                     |
| Framework     | Spring Boot 3.x                             |
| Persistência  | Spring Data JPA + Hibernate                 |
| Banco         | PostgreSQL 15+                              |
| Migrations    | Flyway                                      |
| Validação     | Jakarta Bean Validation                     |
| Documentação  | SpringDoc OpenAPI (Swagger UI)              |
| Testes        | JUnit 5 + Mockito + Testcontainers          |
| Build         | Maven                                       |
| Container     | Docker + Docker Compose                     |

---

## 🏗️ Arquitetura

Projeto organizado em camadas, com separação clara de responsabilidades:

```
src/main/java/com/seuprojeto/agenda
├── config/          # Configurações (OpenAPI, CORS, Jackson)
├── controller/      # Endpoints REST
├── dto/             # Request/Response DTOs
├── domain/          # Entidades JPA
├── exception/       # Exceções customizadas + handler global
├── mapper/          # Conversão DTO ↔ Entidade
├── repository/      # Repositórios Spring Data
├── service/         # Regras de negócio
└── AgendaApplication.java
```

---

## 📌 Endpoints principais
```
| Método | Rota                              | Descrição                          |
|--------|-----------------------------------|------------------------------------|
| POST   | `/api/eventos`                    | Criar evento                       |
| GET    | `/api/eventos/{id}`               | Buscar evento por ID               |
| PUT    | `/api/eventos/{id}`               | Atualizar evento                   |
| DELETE | `/api/eventos/{id}`               | Excluir evento (soft delete)       |
| GET    | `/api/eventos?inicio=&fim=`       | Listar eventos por período         |
| GET    | `/api/eventos/busca?q=`           | Busca textual                      |
| GET    | `/api/eventos/conflitos?...`      | Verificar conflito de horário      |

Documentação completa disponível em `/swagger-ui.html` após subir a aplicação.
```
---

## 🚀 Como executar

### Pré-requisitos
- Java 17+
- Maven 3.9+
- Docker (opcional, para o PostgreSQL)

### Passo a passo

```bash
# 1. Clonar o repositório
git clone https://github.com/seu-usuario/agenda-api.git
cd agenda-api

# 2. Subir o banco com Docker
docker compose up -d postgres

# 3. Rodar a aplicação
./mvnw spring-boot:run
```

A API estará disponível em `http://localhost:8080`.

---

## 🧪 Testes

```bash
./mvnw test
```

Os testes usam **JUnit 5**, **Mockito** para unitários e **Testcontainers** para integração com PostgreSQL real.

---

## 🗺️ Roadmap
```
- [ ] Sprint 0 — Fundação do projeto
- [ ] Sprint 1 — CRUD de eventos
- [ ] Sprint 2 — Visões e navegação por período
- [ ] Sprint 3 — Lembretes
- [ ] Sprint 4 — Busca, filtros e conflitos
- [ ] Sprint 5 — Qualidade e release do MVP
- [ ] Pós-MVP — Recorrência, múltiplos lembretes, multiusuário
```
---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.


---

## 3. Dica extra: `pom.xml` com metadados

Para o GitHub reconhecer a stack na barra lateral do repositório, inclua no `pom.xml`:

```xml
<name>agenda-api</name>
<description>API REST de agenda pessoal em Java + Spring Boot</description>
<url>https://github.com/seu-usuario/agenda-api</url>
```


