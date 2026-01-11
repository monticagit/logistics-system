import google.generativeai as genai
# Set your API key
genai.configure(api_key="AIzaSyCUv756cw8lM9d_PG2YAXQZBaHrhLdc_JI")

# Create a model instance
model = genai.GenerativeModel('gemini-pro')

# Ask something
response = model.generate_content("Explain machine learning in simple terms.")

# Print the response
print("Gemini response:", response.text)
