import java.io.*;
import jakarta.servlet.*;
import jakarta.servlet.http.*;

public class MembershipServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {

        String name = request.getParameter("name");
        String plan = request.getParameter("plan");
        int months = Integer.parseInt(request.getParameter("months"));

        double pricePerMonth = 0;

        switch (plan) {
            case "Basic":    pricePerMonth = 50;  break;
            case "Standard": pricePerMonth = 100; break;
            case "Premium":  pricePerMonth = 200; break;
        }

        double totalFee = pricePerMonth * months;

        response.setContentType("text/html");
        PrintWriter out = response.getWriter();

        out.println("<!DOCTYPE html>");
        out.println("<html><head><title>Membership Result</title>");
        out.println("<style>");
        out.println("body { font-family: Arial, sans-serif; display: flex; justify-content: center; margin-top: 80px; }");
        out.println(".result-box { background: #f4f4f4; padding: 30px; border-radius: 10px; width: 350px; box-shadow: 0 2px 8px rgba(0,0,0,0.2); text-align: center; }");
        out.println("h2 { color: #007bff; } p { font-size: 16px; } .fee { font-size: 24px; font-weight: bold; color: #28a745; }");
        out.println("a { display: inline-block; margin-top: 15px; padding: 10px 20px; background: #007bff; color: white; border-radius: 5px; text-decoration: none; }");
        out.println("</style></head><body>");
        out.println("<div class='result-box'>");
        out.println("<h2>Membership Summary</h2>");
        out.println("<p>Name: <strong>" + name + "</strong></p>");
        out.println("<p>Plan: <strong>" + plan + "</strong></p>");
        out.println("<p>Duration: <strong>" + months + " month(s)</strong></p>");
        out.println("<p>Rate: <strong>$" + pricePerMonth + "/month</strong></p>");
        out.println("<p>Total Fee: <span class='fee'>$" + totalFee + "</span></p>");
        out.println("<a href='index.html'>&#8592; Go Back</a>");
        out.println("<p style='margin-top:20px; font-size:12px; color:#888;'>&copy; 2024 24071A05J4. All rights reserved.</p>");
        out.println("</div></body></html>");
    }
}
