"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileCode, Copy, Download, Maximize2, X, ChevronRight } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const demoFiles = [
  {
    id: "1",
    name: "app.py",
    path: "app.py",
    language: "python",
    content: `from flask import Flask, request, jsonify
from flask_jwt_extended import JWTManager
from routes.auth import auth_bp
from routes.api import api_bp

app = Flask(__name__)
app.config['JWT_SECRET_KEY'] = 'your-secret-key'

jwt = JWTManager(app)

# Register blueprints
app.register_blueprint(auth_bp, url_prefix='/auth')
app.register_blueprint(api_bp, url_prefix='/api')

@app.route('/health')
def health_check():
    return jsonify({"status": "healthy", "version": "1.0.0"})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)`,
  },
  {
    id: "2",
    name: "auth.py",
    path: "routes/auth.py",
    language: "python",
    content: `from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token
from werkzeug.security import check_password_hash

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/login', methods=['POST'])
def login():
    username = request.json.get('username')
    password = request.json.get('password')

    # Validate credentials
    if not username or not password:
        return jsonify({"error": "Missing credentials"}), 400

    # Create JWT token
    access_token = create_access_token(identity=username)
    return jsonify({"access_token": access_token}), 200`,
  },
  {
    id: "3",
    name: "test_auth.py",
    path: "tests/test_auth.py",
    language: "python",
    content: `import pytest
from app import app

@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as client:
        yield client

def test_login_success(client):
    response = client.post('/auth/login', json={
        'username': 'test',
        'password': 'test123'
    })
    assert response.status_code == 200
    assert 'access_token' in response.get_json()

def test_login_missing_credentials(client):
    response = client.post('/auth/login', json={})
    assert response.status_code == 400`,
  },
  {
    id: "4",
    name: "implementation.py",
    path: "outputs/implementation.py",
    language: "python",
    content: `from flask import Flask, jsonify

app = Flask(__name__)


@app.get("/health")
def health_check():
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)`,
  },
];

const languageColors: Record<string, string> = {
  python: "text-accent-warning",
  markdown: "text-accent-primary",
  javascript: "text-accent-success",
  typescript: "text-accent-secondary",
};

export default function CodeEditor() {
  const [activeFileId, setActiveFileId] = useState("1");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { files: storeFiles } = useAppStore();

  const files = storeFiles.length > 0 ? storeFiles : demoFiles;

  useEffect(() => {
    const codeFile = files.find((file) => file.id === "code");
    if (codeFile) {
      setActiveFileId("code");
      return;
    }

    const firstPython = files.find((file) => file.language === "python");
    if (firstPython) {
      setActiveFileId(firstPython.id);
    }
  }, [files]);

  const activeFile = files.find((f) => f.id === activeFileId) || files[0];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(activeFile.content);
  };

  const downloadFile = () => {
    const blob = new Blob([activeFile.content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = activeFile.name;
    a.click();
  };

  return (
    <AnimatePresence>
      <motion.div
        layout
        className={cn(
          "rounded-2xl bg-[#0D1117] border border-white/10 overflow-hidden flex flex-col",
          isFullscreen ? "fixed inset-4 z-50" : "relative"
        )}
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-[#161B22]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {files.map((file) => (
                <button
                  key={file.id}
                  onClick={() => setActiveFileId(file.id)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-all relative",
                    activeFileId === file.id
                      ? "bg-background-card text-text-primary border border-white/10"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                  )}
                >
                  <FileCode className={cn("w-3.5 h-3.5", languageColors[file.language] || "text-text-secondary")} />
                  {file.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button onClick={copyToClipboard} className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors" title="Copy">
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button onClick={downloadFile} className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors" title="Download">
              <Download className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => setIsFullscreen(!isFullscreen)} className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-text-primary transition-colors" title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}>
              {isFullscreen ? <X className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className="px-4 py-1.5 bg-[#0D1117] border-b border-white/5 flex items-center gap-1 text-[10px] text-text-secondary">
          <span>project</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-text-primary">{activeFile.path}</span>
        </div>

        <div className="flex-1 overflow-auto p-4 font-mono text-sm leading-relaxed">
          <pre className="text-text-primary/90">
            <code>{activeFile.content}</code>
          </pre>
        </div>

        <div className="px-4 py-1.5 bg-[#161B22] border-t border-white/5 flex items-center justify-between text-[10px] text-text-secondary">
          <div className="flex items-center gap-3">
            <span className="uppercase">{activeFile.language}</span>
            <span>UTF-8</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Ln {activeFile.content.split("\n").length}</span>
            <span>Col 1</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}