using Microsoft.AspNetCore.Mvc;
using FamilyTree.Server.Models;
using FamilyTree.Server.DAL;

namespace FamilyTree.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FamilyController : ControllerBase
    {
        private readonly FamilyDAL _dal;

        public FamilyController(IConfiguration config)
        {
            _dal = new FamilyDAL(config);
        }

        [HttpGet]
        public IActionResult GetAll()
        {
            try
            {
                var members = _dal.GetAll();
                return Ok(members);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            try
            {
                var member = _dal.GetById(id);
                if (member == null)
                    return NotFound($"Family member with ID {id} not found.");
                
                return Ok(member);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPost]
        public IActionResult Add([FromBody] FamilyMember member)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                var newId = _dal.Add(member);
                member.MemberID = newId;
                return CreatedAtAction(nameof(GetById), new { id = newId }, member);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] FamilyMember member)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(ModelState);

                if (id != member.MemberID)
                    return BadRequest("ID mismatch");

                var existingMember = _dal.GetById(id);
                if (existingMember == null)
                    return NotFound($"Family member with ID {id} not found.");

                var success = _dal.Update(member);
                if (!success)
                    return StatusCode(500, "Failed to update family member");

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            try
            {
                var existingMember = _dal.GetById(id);
                if (existingMember == null)
                    return NotFound($"Family member with ID {id} not found.");

                var success = _dal.Delete(id);
                if (!success)
                    return StatusCode(500, "Failed to delete family member");

                return NoContent();
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }
    }
} 