# Use the official NGINX image as the base
FROM nginx:latest

# Copy your static site files into the default nginx public directory
COPY Frontend /usr/share/nginx/html

# Expose port 80 to listen for HTTP requests
EXPOSE 80

# Start nginx in the foreground (so Docker keeps the container running)
CMD ["nginx", "-g", "daemon off;"]
