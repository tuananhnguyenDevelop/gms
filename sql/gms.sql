

USE GymManagementSystem;
GO

-- USER ACCOUNT
CREATE TABLE USER_ACCOUNT (
    UserID INT PRIMARY KEY IDENTITY(1,1),
    Username NVARCHAR(50) NOT NULL UNIQUE,
    Password NVARCHAR(255) NOT NULL,
    Role NVARCHAR(20) NOT NULL,
    MemberID INT NULL,
    TrainerID INT NULL,
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE()
);

-- MEMBER
CREATE TABLE MEMBER (
    MemberID INT PRIMARY KEY IDENTITY(1,1),
    FullName NVARCHAR(100) NOT NULL,
    DateOfBirth DATE NOT NULL,
    Gender NVARCHAR(10) NOT NULL,
    Phone NVARCHAR(15) NOT NULL,
    Email NVARCHAR(100),
    Address NVARCHAR(255),
    JoinDate DATE NOT NULL,
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE()
);

-- TRAINER
CREATE TABLE TRAINER (
    TrainerID INT PRIMARY KEY IDENTITY(1,1),
    FullName NVARCHAR(100) NOT NULL,
    Phone NVARCHAR(15) NOT NULL,
    Email NVARCHAR(100) ,
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE()
);

-- SPECIALTY
CREATE TABLE SPECIALTY (
    SpecialtyID INT PRIMARY KEY IDENTITY(1,1),
    SpecialtyName NVARCHAR(100) NOT NULL,
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE()
);

-- TRAINER_SPECIALTY
CREATE TABLE TRAINER_SPECIALTY (
    TrainerID INT NOT NULL,
    SpecialtyID INT NOT NULL,
    PRIMARY KEY (TrainerID, SpecialtyID),
    FOREIGN KEY (TrainerID) REFERENCES TRAINER(TrainerID),
    FOREIGN KEY (SpecialtyID) REFERENCES SPECIALTY(SpecialtyID)
);

-- PACKAGE
CREATE TABLE PACKAGE (
    PackageID INT PRIMARY KEY IDENTITY(1,1),
    PackageName NVARCHAR(100) NOT NULL,
    Duration INT NOT NULL,
    Price DECIMAL(10,2) NOT NULL,
    Description NVARCHAR(255),
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE()
);

-- MEMBERSHIP
CREATE TABLE MEMBERSHIP (
    MembershipID INT PRIMARY KEY IDENTITY(1,1),
    MemberID INT NOT NULL,
    PackageID INT NOT NULL,
    StartDate DATE,
    EndDate DATE,
    Status NVARCHAR(20),
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE(),
    FOREIGN KEY (MemberID) REFERENCES MEMBER(MemberID),
    FOREIGN KEY (PackageID) REFERENCES PACKAGE(PackageID)
);

-- PAYMENT METHOD
CREATE TABLE PAYMENT_METHOD (
    PaymentMethodID INT PRIMARY KEY IDENTITY(1,1),
    MethodName NVARCHAR(50) NOT NULL,
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE()
);

-- PAYMENT
CREATE TABLE PAYMENT (
    PaymentID INT PRIMARY KEY IDENTITY(1,1),
    MembershipID INT NOT NULL,
    PaymentMethodID INT NOT NULL,
    Amount DECIMAL(10,2) NOT NULL,
    PaymentDate DATE NOT NULL,
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE(),
    FOREIGN KEY (MembershipID) REFERENCES MEMBERSHIP(MembershipID),
    FOREIGN KEY (PaymentMethodID) REFERENCES PAYMENT_METHOD(PaymentMethodID)
);

-- SCHEDULE
CREATE TABLE SCHEDULE (
    ScheduleID INT PRIMARY KEY IDENTITY(1,1),
    MemberID INT NOT NULL,
    TrainerID INT NOT NULL,
    Date DATE NOT NULL,
    Time TIME NOT NULL,
    CreatedDate DATE DEFAULT GETDATE(),
    UpdatedDate DATE DEFAULT GETDATE(),
    FOREIGN KEY (MemberID) REFERENCES MEMBER(MemberID),
    FOREIGN KEY (TrainerID) REFERENCES TRAINER(TrainerID)
);

-- ADD FOREIGN KEYS TO USER_ACCOUNT
ALTER TABLE USER_ACCOUNT
ADD CONSTRAINT FK_USER_MEMBER FOREIGN KEY (MemberID) REFERENCES MEMBER(MemberID);

ALTER TABLE USER_ACCOUNT
ADD CONSTRAINT FK_USER_TRAINER FOREIGN KEY (TrainerID) REFERENCES TRAINER(TrainerID);

---------------------------------------------------
-- INSERT SAMPLE DATA
---------------------------------------------------

-- MEMBERS
INSERT INTO MEMBER (FullName, DateOfBirth, Gender, Phone, Email, Address, JoinDate)
VALUES
(N'Nguyễn Văn A', '2000-05-10', N'Nam', '0909000001', 'member1@gym.com', N'HCM', GETDATE()),
(N'Trần Thị B', '1998-08-20', N'Nữ', '0909000002', 'member2@gym.com', N'Hà Nội', GETDATE());

-- TRAINERS
INSERT INTO TRAINER (FullName, Phone, Email)
VALUES
(N'Nguyễn Minh HLV', '0911000001', 'trainer1@gym.com'),
(N'Trần Quốc Coach', '0911000002', 'trainer2@gym.com');

-- SPECIALTIES
INSERT INTO SPECIALTY (SpecialtyName)
VALUES
(N'Gym'),
(N'Yoga'),
(N'Cardio'),
(N'Powerlifting'),
(N'Bodybuilding');

-- TRAINER SPECIALTY
INSERT INTO TRAINER_SPECIALTY (TrainerID, SpecialtyID)
VALUES
(1,1),
(1,4),
(2,2),
(2,3);

-- PACKAGES
INSERT INTO PACKAGE (PackageName, Duration, Price, Description)
VALUES
(N'Gói 1 tháng', 30, 500000, N'Tập cơ bản 1 tháng'),
(N'Gói 3 tháng', 90, 1200000, N'Tập nâng cao 3 tháng'),
(N'Gói VIP 6 tháng', 180, 3000000, N'Tập VIP kèm PT');

-- MEMBERSHIP
INSERT INTO MEMBERSHIP (MemberID, PackageID, StartDate, EndDate, Status)
VALUES
(1,1, GETDATE(), DATEADD(DAY,30,GETDATE()), N'Active'),
(2,2, GETDATE(), DATEADD(DAY,90,GETDATE()), N'Active');

-- PAYMENT METHODS
INSERT INTO PAYMENT_METHOD (MethodName)
VALUES
(N'Tiền mặt'),
(N'Chuyển khoản'),
(N'Thẻ tín dụng');

-- PAYMENTS
INSERT INTO PAYMENT (MembershipID, PaymentMethodID, Amount, PaymentDate)
VALUES
(1,1,500000,GETDATE()),
(2,2,1200000,GETDATE());

-- SCHEDULE
INSERT INTO SCHEDULE (MemberID, TrainerID, Date, Time)
VALUES
(1,1,'2026-05-10','08:00'),
(2,2,'2026-05-11','09:30');

-- USER ACCOUNTS
INSERT INTO USER_ACCOUNT (Username, Password, Role, MemberID, TrainerID)
VALUES
('admin', 'admin123', 'Admin', NULL, NULL),
('staff01', 'staff123', 'Staff', NULL, NULL),
('member01', 'member123', 'Member', 1, NULL),
('trainer01', 'trainer123', 'Trainer', NULL, 1);