using HelpDesk.Application.Interfaces.TicketMessages;
using HelpDesk.Domain.Entities;
using HelpDesk.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace HelpDesk.Infrastructure.Repositories
{
    public class TicketMessageRepository : ITicketMessageRepository
    {
        private readonly HelpDeskDbContext _context;

        public TicketMessageRepository(HelpDeskDbContext context)
        {
            _context = context;
        }

        public async Task<List<TicketMessage>> GetMessagesByTicketId(int ticketId)
        {
            return await _context.TicketMessages
                .Include(m => m.Sender) // معناه اننا نريد جلب بيانات المرسل مع كل رسالة
                .Where(m => m.TicketId == ticketId) //جلب رسائل التذكرة المطلوبة فقط
                .OrderBy(m => m.CreatedAt) // ترتيب الرسائل من الأقدم للأحدث
                .ToListAsync();
        }

        public async Task AddMessage(TicketMessage message)
        {
            await _context.TicketMessages.AddAsync(message);
        }

        public async Task SaveChanges()
        {
            await _context.SaveChangesAsync();
        }
    }
}
