import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

const String apiBase = 'http://localhost:3000'; // Replace with on-prem server IP/port

class UserRequestScreen extends StatefulWidget {
  @override
  _UserRequestScreenState createState() => _UserRequestScreenState();
}

class _UserRequestScreenState extends State<UserRequestScreen> {
  final _formKey = GlobalKey<FormState>();
  String assetType = '';
  String reason = '';

  Future<void> submitRequest() async {
    if (_formKey.currentState!.validate()) {
      final res = await http.post(
        Uri.parse('$apiBase/requests'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'user_id': 'emp001', 'asset_type': assetType, 'reason': reason}), // Assume user_id from auth
      );
      if (res.statusCode == 201) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Request submitted')));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Submit Request')),
      body: Form(
        key: _formKey,
        child: Column(
          children: [
            TextFormField(
              decoration: InputDecoration(labelText: 'Asset Type'),
              onChanged: (val) => assetType = val,
              validator: (val) => val!.isEmpty ? 'Required' : null,
            ),
            TextFormField(
              decoration: InputDecoration(labelText: 'Reason'),
              onChanged: (val) => reason = val,
              validator: (val) => val!.isEmpty ? 'Required' : null,
            ),
            ElevatedButton(onPressed: submitRequest, child: Text('Submit')),
            // Add surrender button similarly
          ],
        ),
      ),
    );
  }
}