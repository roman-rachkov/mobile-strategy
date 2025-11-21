# Этап 1: Сборка проекта с помощью Maven
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app
COPY . .
RUN mvn clean install -DskipTests

# Этап 2: Создание итогового, легковесного образа с JRE
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
# Копируем .jar файл из этапа сборки
COPY --from=build /app/target/app.jar .
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
