import SwiftUI
import WebKit

@main
struct SocialQuizApp: App {
    var body: some Scene {
        WindowGroup {
            ConnectView()
        }
    }
}

struct ConnectView: View {
    @State private var address = "http://"
    @State private var connectedURL: URL?
    @State private var errorMessage: String?

    var body: some View {
        Group {
            if let url = connectedURL {
                VStack(spacing: 0) {
                    HStack {
                        Text("SOCIAL QUIZ")
                            .font(.headline)
                            .foregroundColor(Color(red: 0.47, green: 0.34, blue: 0.96))
                        Spacer()
                        Button("Changer de serveur") {
                            connectedURL = nil
                        }
                        .font(.subheadline)
                    }
                    .padding()
                    PlayerWebView(url: url)
                }
            } else {
                VStack(alignment: .leading, spacing: 18) {
                    Text("SOCIAL QUIZ")
                        .font(.largeTitle.bold())
                        .foregroundColor(Color(red: 0.47, green: 0.34, blue: 0.96))
                    Text("Connecte ton iPhone au même Wi-Fi que le PC organisateur. Recopie l’adresse affichée sur l’écran organisateur.")
                        .font(.body)
                    TextField("http://192.168.1.20:3000", text: $address)
                        .keyboardType(.URL)
                        .textInputAutocapitalization(.never)
                        .autocorrectionDisabled()
                        .textFieldStyle(.roundedBorder)
                    Button {
                        connect()
                    } label: {
                        Text("SE CONNECTER")
                            .frame(maxWidth: .infinity)
                            .padding()
                            .background(Color(red: 0.47, green: 0.34, blue: 0.96))
                            .foregroundColor(.white)
                            .clipShape(RoundedRectangle(cornerRadius: 12))
                    }
                    if let errorMessage {
                        Text(errorMessage)
                            .foregroundColor(.red)
                            .font(.footnote)
                    }
                    Spacer()
                }
                .padding(24)
                .background(Color(red: 0.98, green: 0.95, blue: 0.98))
            }
        }
    }

    private func connect() {
        let value = address.trimmingCharacters(in: .whitespacesAndNewlines)
        let normalized = value.hasPrefix("http://") || value.hasPrefix("https://") ? value : "http://" + value
        guard let url = URL(string: normalized),
              let scheme = url.scheme, ["http", "https"].contains(scheme),
              url.host != nil else {
            errorMessage = "Entre une adresse valide affichée sur le PC."
            return
        }
        errorMessage = nil
        connectedURL = url
    }
}

struct PlayerWebView: UIViewRepresentable {
    let url: URL

    func makeUIView(context: Context) -> WKWebView {
        let configuration = WKWebViewConfiguration()
        let view = WKWebView(frame: .zero, configuration: configuration)
        view.allowsBackForwardNavigationGestures = true
        view.load(URLRequest(url: url))
        return view
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {
        if uiView.url == nil {
            uiView.load(URLRequest(url: url))
        }
    }
}
