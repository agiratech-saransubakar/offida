import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'screens/admin_dashboard.dart';
import 'screens/user_request.dart';

void main() {
  runApp(MyApp());
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Offida',
      theme: ThemeData(primarySwatch: Colors.blue),
      home: LoginScreen(), // Placeholder for login; route to dashboard or request based on role
    );
  }
}

class LoginScreen extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Login')),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            ElevatedButton(
              onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => AdminDashboard())),
              child: Text('Admin Login'),
            ),
            ElevatedButton(
              onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => UserRequestScreen())),
              child: Text('User Login'),
            ),
          ],
        ),
      ),
    );
  }
}