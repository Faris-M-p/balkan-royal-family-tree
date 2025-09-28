using System.Data.SqlClient;
using FamilyTree.Server.Models;

namespace FamilyTree.Server.DAL
{
    public class FamilyDAL
    {
        private readonly string _connectionString;

        public FamilyDAL(IConfiguration config)
        {
            _connectionString = config.GetConnectionString("DefaultConnection") ??
                throw new InvalidOperationException("Connection string 'DefaultConnection' not found.");
        }

        public List<FamilyMember> GetAll()
        {
            var list = new List<FamilyMember>();
            try
            {
                using var conn = new SqlConnection(_connectionString);
                var cmd = new SqlCommand("SELECT * FROM FamilyMember ORDER BY Generation, MemberID", conn);
                conn.Open();
                var reader = cmd.ExecuteReader();
                while (reader.Read())
                {
                    list.Add(new FamilyMember
                    {
                        MemberID = Convert.ToInt32(reader["MemberID"]),
                        FirstName = reader["FirstName"]?.ToString() ?? string.Empty,
                        Gender = reader["Gender"]?.ToString() ?? string.Empty,
                        Relation = Convert.ToInt32(reader["Relation"]),
                        RelationID = reader["RelationID"] != DBNull.Value ? Convert.ToInt32(reader["RelationID"]) : null,
                        Generation = Convert.ToInt32(reader["Generation"]),
                        RelationshipToRoot = reader["RelationshipToRoot"]?.ToString() ?? string.Empty
                    });
                }
            }
            catch (Exception ex)
            {
                throw new Exception($"Error retrieving family members: {ex.Message}", ex);
            }
            return list;
        }

        public FamilyMember? GetById(int id)
        {
            try
            {
                using var conn = new SqlConnection(_connectionString);
                var cmd = new SqlCommand("SELECT * FROM FamilyMember WHERE MemberID = @id", conn);
                cmd.Parameters.AddWithValue("@id", id);
                conn.Open();
                var reader = cmd.ExecuteReader();
                if (reader.Read())
                {
                    return new FamilyMember
                    {
                        MemberID = Convert.ToInt32(reader["MemberID"]),
                        FirstName = reader["FirstName"]?.ToString() ?? string.Empty,
                        Gender = reader["Gender"]?.ToString() ?? string.Empty,
                        Relation = Convert.ToInt32(reader["Relation"]),
                        RelationID = reader["RelationID"] != DBNull.Value ? Convert.ToInt32(reader["RelationID"]) : null,
                        Generation = Convert.ToInt32(reader["Generation"]),
                        RelationshipToRoot = reader["RelationshipToRoot"]?.ToString() ?? string.Empty
                    };
                }
                return null;
            }
            catch (Exception ex)
            {
                throw new Exception($"Error retrieving family member with ID {id}: {ex.Message}", ex);
            }
        }

        public int Add(FamilyMember member)
        {
            using var conn = new SqlConnection(_connectionString);
            var cmd = new SqlCommand(@"
                INSERT INTO FamilyMember (FirstName, Gender, Relation, RelationID, Generation, RelationshipToRoot)
                VALUES (@FirstName, @Gender, @Relation, @RelationID, @Generation, @RelationshipToRoot);
                SELECT SCOPE_IDENTITY();", conn);

            cmd.Parameters.AddWithValue("@FirstName", member.FirstName);
            cmd.Parameters.AddWithValue("@Gender", member.Gender);
            cmd.Parameters.AddWithValue("@Relation", member.Relation);
            cmd.Parameters.AddWithValue("@RelationID", (object?)member.RelationID ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@Generation", member.Generation);
            cmd.Parameters.AddWithValue("@RelationshipToRoot", member.RelationshipToRoot);

            conn.Open();
            return Convert.ToInt32(cmd.ExecuteScalar());
        }

        public bool Update(FamilyMember member)
        {
            using var conn = new SqlConnection(_connectionString);
            var cmd = new SqlCommand(@"
                UPDATE FamilyMember 
                SET FirstName = @FirstName, Gender = @Gender, Relation = @Relation, 
                    RelationID = @RelationID, Generation = @Generation, RelationshipToRoot = @RelationshipToRoot
                WHERE MemberID = @MemberID", conn);

            cmd.Parameters.AddWithValue("@MemberID", member.MemberID);
            cmd.Parameters.AddWithValue("@FirstName", member.FirstName);
            cmd.Parameters.AddWithValue("@Gender", member.Gender);
            cmd.Parameters.AddWithValue("@Relation", member.Relation);
            cmd.Parameters.AddWithValue("@RelationID", (object?)member.RelationID ?? DBNull.Value);
            cmd.Parameters.AddWithValue("@Generation", member.Generation);
            cmd.Parameters.AddWithValue("@RelationshipToRoot", member.RelationshipToRoot);

            conn.Open();
            return cmd.ExecuteNonQuery() > 0;
        }

        public bool Delete(int id)
        {
            using var conn = new SqlConnection(_connectionString);
            var cmd = new SqlCommand("DELETE FROM FamilyMember WHERE MemberID = @id", conn);
            cmd.Parameters.AddWithValue("@id", id);
            conn.Open();
            return cmd.ExecuteNonQuery() > 0;
        }
    }
}