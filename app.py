import http.server
import socketserver
import os

PORT = 3000

# Change to current directory
os.chdir(os.path.dirname(os.path.abspath(__file__)))

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Server running at: http://localhost:{PORT}")
    print("Press CTRL+C to stop.")
    httpd.serve_forever()