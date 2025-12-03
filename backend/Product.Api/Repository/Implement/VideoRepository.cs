using ProductService.Api.Models;
using ProductService.Api.Repository.Interface;

namespace ProductService.Api.Repository.Implement
{
    public class VideoRepository: IVideoRepository
    {
        private readonly Fullstack1Context _context;
        public VideoRepository(Fullstack1Context context)
        {
            _context = context;
        }
        public async Task<Video> AddVideoAsync(Video video)
        {
            await _context.Videos.AddAsync(video);  
            await _context.SaveChangesAsync();      
            return video;                           
        }


    }
}
