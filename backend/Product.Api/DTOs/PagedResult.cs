namespace ProductService.Api.DTOs
{
    public class PagedResult<T>
    {
        public List<T> items { get; set; }
        public int TotalIterm { get; set; }
        public int PageSize { get; set; }
        public int CurrentPage { get; set; }
        public int TotalPage {  get; set; }
    }
}
