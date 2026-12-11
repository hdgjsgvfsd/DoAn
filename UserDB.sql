CREATE DATABASE UserDB;
GO

USE UserDB;
GO

CREATE TABLE Users (
    ID INT PRIMARY KEY IDENTITY(1,1),
    Email NVARCHAR(50),
    Pass NVARCHAR(50)
);

INSERT INTO Users (Email, Pass) VALUES 
('test1@gmail.com', 'test1@gmail.com'),
('test2@gmail.com', 'test2@gmail.com');
GO
<<<<<<< Updated upstream
=======

select *from Users
>>>>>>> Stashed changes
