USE family;
GO

-- Create FamilyMember Table (if not exists)
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'FamilyMember')
BEGIN
    CREATE TABLE FamilyMember (
        MemberID INT PRIMARY KEY IDENTITY(1,1),
        FirstName NVARCHAR(50) NOT NULL,
        SecondName NVARCHAR(50) NOT NULL,
        Age INT NOT NULL,
        Gender CHAR(1) NOT NULL,
        PhoneNumber NVARCHAR(15),
        Relation INT NOT NULL,         -- 1=Child, 2=Spouse
        RelationID INT NULL,           -- MemberID it is related to
        Generation INT NOT NULL,
        RelationshipToRoot NVARCHAR(100)
    );
    
    PRINT 'FamilyMember table created successfully.';
END
ELSE
BEGIN
    PRINT 'FamilyMember table already exists.';
END
GO

-- Clear existing data (optional - uncomment if you want to reset data)
-- DELETE FROM FamilyMember;
-- GO

-- Insert Sample Data (only if table is empty)
IF NOT EXISTS (SELECT TOP 1 1 FROM FamilyMember)
BEGIN
    INSERT INTO FamilyMember (FirstName, SecondName, Age, Gender, PhoneNumber, Relation, RelationID, Generation, RelationshipToRoot)
    VALUES 
    ('Aaron', 'Doe', 75, 'M', '9876543210', 1, NULL, 1, 'Grandpa'),
    ('Eleanor', 'Doe', 72, 'F', '9876543211', 2, 1, 1, 'Grandma'),
    ('Richard', 'Doe', 42, 'M', '9876543212', 1, 1, 2, 'Father'),
    ('Hannah', 'Doe', 40, 'F', '9876543213', 2, 3, 2, 'Mother'),
    ('Helene', 'Doe', 20, 'F', '9876543214', 1, 3, 3, 'Me'),
    ('Michael', 'Doe', 18, 'M', '9876543215', 1, 3, 3, 'Brother'),
    ('Sarah', 'Doe', 15, 'F', '9876543216', 1, 3, 3, 'Sister');
    
    PRINT 'Sample data inserted successfully.';
END
ELSE
BEGIN
    PRINT 'Sample data already exists.';
END
GO

-- Verify data
SELECT * FROM FamilyMember ORDER BY Generation, MemberID;
GO 