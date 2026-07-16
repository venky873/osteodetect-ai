import Map "mo:core/Map";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Float "mo:core/Float";
import Order "mo:core/Order";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Recommendations = [Text];
  type ActivityLevel = { #low; #moderate; #high };

  type PatientRecord = {
    id : Nat;
    name : Text;
    age : Nat;
    gender : Text;
    bmi : Float;
    vitaminD : Float;
    calcium : Float;
    tScore : Float;
    familyHistory : Bool;
    smoking : Bool;
    alcohol : Bool;
    activityLevel : Text;
    timestamp : Int;
    riskScore : Float;
    classification : Text;
    fractureProbability : Float;
    recommendations : Recommendations;
  };

  module PatientRecord {
    public func compareByTimestampDescending(a : PatientRecord, b : PatientRecord) : Order.Order {
      Int.compare(b.timestamp, a.timestamp);
    };
  };

  var recordCounter = 0;
  let records = Map.empty<Nat, PatientRecord>();

  func calculateRiskScore(tScore : Float, age : Nat, bmi : Float, vitaminD : Float, calcium : Float, familyHistory : Bool, smoking : Bool, alcohol : Bool, activityLevel : ActivityLevel) : Float {
    var score : Float = 0;

    // T-score
    if (tScore < -2.5) { score := score + 50 } else if (tScore < -1.0) { score := score + 25 };

    // Age
    if (age > 70) { score := score + 20 } else if (age > 60) { score := score + 12 } else if (age > 50) { score := score + 6 };

    // BMI
    if (bmi < 18.5) { score := score + 10 } else if (bmi < 22) { score := score + 5 };

    // Vitamin D
    if (vitaminD < 20) { score := score + 10 } else if (vitaminD < 30) { score := score + 5 };

    // Calcium
    if (calcium < 8.5) { score := score + 8 };

    // Family history
    if (familyHistory) { score := score + 8 };

    // Smoking
    if (smoking) { score := score + 6 };

    // Alcohol
    if (alcohol) { score := score + 4 };

    // Activity
    switch (activityLevel) {
      case (#low) { score := score + 8 };
      case (#moderate) { score := score + 3 };
      case (#high) {};
    };

    if (score > 100) { return 100 };
    score;
  };

  func classifyRisk(score : Float) : Text {
    if (score >= 50) {
      "Osteoporosis";
    } else if (score >= 25) {
      "Osteopenia";
    } else {
      "Normal";
    };
  };

  func calculateFractureProbability(riskScore : Float) : Float {
    let probability = riskScore * 0.7;
    if (probability > 95) { return 95 };
    probability;
  };

  func generateRecommendations(classification : Text, riskScore : Float, tScore : Float, vitaminD : Float, calcium : Float) : Recommendations {
    var recs : Recommendations = [];

    // General recommendations
    recs := recs.concat([
      "Maintain a balanced diet rich in calcium and vitamin D.",
      "Engage in regular weight-bearing and muscle-strengthening exercises.",
      "Avoid tobacco use and limit alcohol consumption.",
      "Ensure adequate exposure to sunlight for natural vitamin D synthesis.",
    ]);

    // Classification-based recommendations
    if (classification == "Osteoporosis") {
      recs := recs.concat([
        "Consult a healthcare provider for osteoporosis medications.",
        "Consider bone density testing and regular monitoring.",
        "Implement fall prevention strategies at home.",
        "Discuss potential need for calcium and vitamin D supplements with your doctor.",
      ]);
    } else if (classification == "Osteopenia") {
      recs := recs.concat([
        "Monitor bone density regularly.",
        "Increase intake of calcium and vitamin D-rich foods.",
        "Maintain a healthy weight and active lifestyle.",
      ]);
    };

    // Specific risk factor recommendations
    if (vitaminD < 20) {
      recs := recs.concat([
        "Increase consumption of vitamin D-rich foods.",
        "Consider vitamin D supplementation after consulting a healthcare provider.",
      ]);
    };

    if (calcium < 8.5) {
      recs := recs.concat([
        "Consume more dairy products, leafy greens, and fortified foods.",
        "Discuss calcium supplementation with your physician.",
      ]);
    };

    recs;
  };

  public shared ({ caller }) func submitAssessment(name : Text, age : Nat, gender : Text, bmi : Float, vitaminD : Float, calcium : Float, tScore : Float, familyHistory : Bool, smoking : Bool, alcohol : Bool, rawActivityLevel : Text) : async PatientRecord {
    if (name == "" or gender == "" or age == 0) {
      Runtime.trap("Invalid input");
    };

    let activityLevel : ActivityLevel = switch (rawActivityLevel) {
      case ("low") { #low };
      case ("moderate") { #moderate };
      case ("high") { #high };
      case (_) { #moderate };
    };

    let riskScore = calculateRiskScore(tScore, age, bmi, vitaminD, calcium, familyHistory, smoking, alcohol, activityLevel);
    let classification = classifyRisk(riskScore);
    let fractureProbability = calculateFractureProbability(riskScore);
    let recommendations = generateRecommendations(classification, riskScore, tScore, vitaminD, calcium);

    recordCounter += 1;
    let newId = recordCounter;

    let record : PatientRecord = {
      id = newId;
      name;
      age;
      gender;
      bmi;
      vitaminD;
      calcium;
      tScore;
      familyHistory;
      smoking;
      alcohol;
      activityLevel = rawActivityLevel;
      timestamp = Time.now();
      riskScore;
      classification;
      fractureProbability;
      recommendations;
    };

    records.add(newId, record);
    record;
  };

  public query ({ caller }) func getPatientRecords() : async [PatientRecord] {
    records.values().toArray().sort(PatientRecord.compareByTimestampDescending);
  };

  public query ({ caller }) func getRecordById(id : Nat) : async ?PatientRecord {
    records.get(id);
  };

  public shared ({ caller }) func deleteRecord(id : Nat) : async Bool {
    if (records.containsKey(id)) {
      records.remove(id);
      true;
    } else {
      false;
    };
  };

  public query ({ caller }) func getStats() : async {
    recordCount : Nat;
    averageRiskScore : Float;
    normalCount : Nat;
    osteopeniaCount : Nat;
    osteoporosisCount : Nat;
  } {
    let allRecords = records.values().toArray();
    let recordCount = allRecords.size();
    if (recordCount == 0) {
      return {
        recordCount = 0;
        averageRiskScore = 0;
        normalCount = 0;
        osteopeniaCount = 0;
        osteoporosisCount = 0;
      };
    };

    let totalRiskScore = allRecords.foldLeft(
      0.0,
      func(acc, record) { acc + record.riskScore },
    );

    let classificationCounts = allRecords.foldLeft(
      (0, 0, 0),
      func((normal, osteopenia, osteoporosis), record) {
        switch (record.classification) {
          case ("Normal") { (normal + 1, osteopenia, osteoporosis) };
          case ("Osteopenia") { (normal, osteopenia + 1, osteoporosis) };
          case ("Osteoporosis") { (normal, osteopenia, osteoporosis + 1) };
          case (_) { (normal, osteopenia, osteoporosis) };
        };
      },
    );

    {
      recordCount;
      averageRiskScore = totalRiskScore / recordCount.toFloat();
      normalCount = classificationCounts.0;
      osteopeniaCount = classificationCounts.1;
      osteoporosisCount = classificationCounts.2;
    };
  };
};
