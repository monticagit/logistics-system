import google.generativeai as genai

# --- Configuration ---
# IMPORTANT: Replace "YOUR_API_KEY_HERE" with your actual Gemini API key.
# For better security, consider using environment variables instead of hardcoding the key.
API_KEY = "AIzaSyCUv756cw8lM9d_PG2YAXQZBaHrhLdc_JI"
genai.configure(api_key=API_KEY)


# --- Model Initialization ---
# Create an instance of the Gemini Pro model.
model = genai.GenerativeModel('gemini-1.5-pro-latest')


# --- Prompt and API Call ---
# Define the prompt you want to send to the model.
prompt = "What are the three largest cities in California by population?"

print("Sending prompt to Gemini... 🤖")
# Send the prompt to the model and get the response.
response = model.generate_content(prompt)


# --- Print the Response ---
# Print the text part of the model's response.
print("\n--- Gemini's Response ---")
print(response.text)