namespace FamilyTree.Server.Models
{
    public class FamilyMember
    {
        public int MemberID { get; set; }
        public string FirstName { get; set; } = string.Empty;
        public string Gender { get; set; } = string.Empty;
        public int Relation { get; set; } // 0=Root, 1=Child, 2=Spouse
        public int? RelationID { get; set; } // MemberID it is related to
        public int Generation { get; set; }
        public string RelationshipToRoot { get; set; } = string.Empty;
    }
} 