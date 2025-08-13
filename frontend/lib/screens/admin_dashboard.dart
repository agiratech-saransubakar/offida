import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

const String apiBase = 'http://localhost:3000'; // Replace with on-prem server IP/port

class AdminDashboard extends StatefulWidget {
  @override
  _AdminDashboardState createState() => _AdminDashboardState();
}

class _AdminDashboardState extends State<AdminDashboard> {
  List<dynamic> assets = [];
  List<dynamic> suspicious = [];

  @override
  void initState() {
    super.initState();
    fetchData();
  }

  Future<void> fetchData() async {
    final assetsRes = await http.get(Uri.parse('$apiBase/dashboard/assets'));
    final suspRes = await http.get(Uri.parse('$apiBase/dashboard/suspicious'));
    setState(() {
      assets = jsonDecode(assetsRes.body);
      suspicious = jsonDecode(suspRes.body);
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Admin Dashboard')),
      body: SingleChildScrollView(
        child: Column(
          children: [
            Text('All Assets'),
            DataTable(
              columns: [DataColumn(label: Text('ID')), DataColumn(label: Text('Type')), DataColumn(label: Text('Status'))],
              rows: assets.map((a) => DataRow(cells: [
                DataCell(Text(a['id'])),
                DataCell(Text(a['type'])),
                DataCell(Text(a['status'])),
              ])).toList(),
            ),
            Text('Suspicious Devices'),
            DataTable(
              columns: [DataColumn(label: Text('IP')), DataColumn(label: Text('MAC')), DataColumn(label: Text('Timestamp'))],
              rows: suspicious.map((s) => DataRow(cells: [
                DataCell(Text(s['ip'])),
                DataCell(Text(s['mac_address'])),
                DataCell(Text(s['timestamp'])),
              ])).toList(),
            ),
            // Add sections for available, IPs, etc., similarly
          ],
        ),
      ),
    );
  }
}