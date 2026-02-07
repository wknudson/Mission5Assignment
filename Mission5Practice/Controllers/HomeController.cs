using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Mission5Practice.Models;

namespace Mission5Practice.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Calculator()
        {
            return View();
        }
    }
}
