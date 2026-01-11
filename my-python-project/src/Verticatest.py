import vertica_python
import os


# For quick testing, you can hardcode (replace with your actual details):
conn_info = {
    'host': 'utopia-sc.teslamotors.com', # e.g., '192.168.1.100' or 'vertica.example.com'
    'port': 5433,                     # Default Vertica port
    'user': 'msawant',
    'password': 'mumbai0416',
    'database': '',
    'autocommit': True                # Set to False if you want to manage transactions manually
}


try:
    # Establish the connection
    with vertica_python.connect(**conn_info) as connection:
        print("Successfully connected to Vertica!")

        # Create a cursor object
        cursor = connection.cursor()

        # --- Example: Execute a SELECT query ---
        print("\nExecuting a SELECT query...")
        query = "select shipmentid, shipmentstatus from inbounddm.fact_shipment where PlanShipDate > '2025-07-24'"
        cursor.execute(query)

        # Fetch the results
        results = cursor.fetchall()
        print("Query Results:")
        for row in results:
            print(row)

            
# Exception handling
except vertica_python.errors.QueryError as e:
    print(f"Vertica Query Error: {e}")
except Exception as e:
    print(f"An error occurred: {e}")
