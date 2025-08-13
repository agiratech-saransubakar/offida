class Asset {
  final String id;
  final String type;
  final String status;

  Asset({required this.id, required this.type, required this.status});

  factory Asset.fromJson(Map<String, dynamic> json) {
    return Asset(
      id: json['id'],
      type: json['type'],
      status: json['status'],
    );
  }
}   