namespace JobTracker.API.Models;

public class JobApplication
{
    public int Id { get; set; }
    public string CompanyName { get; set; } = string.Empty;
    public string JobTitle { get; set; } = string.Empty;
    public DateTime ApplicationDate { get; set; }
    public ApplicationStatus Status { get; set; }
    public string? Notes { get; set; }
    public string? JobUrl { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public enum ApplicationStatus
{
    Applied,
    PhoneScreen,
    InterviewScheduled,
    TechnicalInterview,
    OfferReceived,
    Rejected,
    Withdrawn
}
