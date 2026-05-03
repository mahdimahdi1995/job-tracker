using JobTracker.API.Data;
using JobTracker.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JobTracker.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ApplicationsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] ApplicationStatus? status)
    {
        var query = db.JobApplications.AsQueryable();
        if (status.HasValue)
            query = query.Where(x => x.Status == status.Value);
        return Ok(await query.OrderByDescending(x => x.ApplicationDate).ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var app = await db.JobApplications.FindAsync(id);
        return app is null ? NotFound() : Ok(app);
    }

    [HttpPost]
    public async Task<IActionResult> Create(JobApplication application)
    {
        application.UpdatedAt = DateTime.UtcNow;
        db.JobApplications.Add(application);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = application.Id }, application);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, JobApplication application)
    {
        if (id != application.Id) return BadRequest();
        application.UpdatedAt = DateTime.UtcNow;
        db.Entry(application).State = EntityState.Modified;
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var app = await db.JobApplications.FindAsync(id);
        if (app is null) return NotFound();
        db.JobApplications.Remove(app);
        await db.SaveChangesAsync();
        return NoContent();
    }

    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        var all = await db.JobApplications.ToListAsync();
        var byStatus = Enum.GetValues<ApplicationStatus>()
            .ToDictionary(s => s.ToString(), s => all.Count(x => x.Status == s));
        return Ok(new { total = all.Count, byStatus });
    }
}
