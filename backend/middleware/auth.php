<?php
require_once __DIR__ . '/../../utils/helpers.php';

class AuthMiddleware {
    private $secret_key = "your_secret_key_here_change_in_production";
    
    public function validateToken() {
        $headers = getallheaders();
        
        if (!isset($headers['Authorization'])) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'No authorization token provided'
            ]);
            exit();
        }

        $token = str_replace('Bearer ', '', $headers['Authorization']);
        
        try {
            $decoded = $this->decodeJWT($token);
            return $decoded;
        } catch (Exception $e) {
            http_response_code(401);
            echo json_encode([
                'success' => false,
                'message' => 'Invalid or expired token'
            ]);
            exit();
        }
    }

    public function generateToken($user_id, $email, $user_type) {
        $issued_at = time();
        $expiration_time = $issued_at + (60 * 60 * 24 * 7); // 7 days
        
        $payload = array(
            'iat' => $issued_at,
            'exp' => $expiration_time,
            'user_id' => $user_id,
            'email' => $email,
            'user_type' => $user_type
        );

        return $this->encodeJWT($payload);
    }

    private function encodeJWT($payload) {
        $header = json_encode(['typ' => 'JWT', 'alg' => 'HS256']);
        $base64UrlHeader = $this->base64UrlEncode($header);
        $base64UrlPayload = $this->base64UrlEncode(json_encode($payload));
        $signature = hash_hmac('sha256', $base64UrlHeader . "." . $base64UrlPayload, $this->secret_key, true);
        $base64UrlSignature = $this->base64UrlEncode($signature);
        
        return $base64UrlHeader . "." . $base64UrlPayload . "." . $base64UrlSignature;
    }

    private function decodeJWT($token) {
        $parts = explode('.', $token);
        
        if (count($parts) !== 3) {
            throw new Exception('Invalid token format');
        }

        $header = json_decode($this->base64UrlDecode($parts[0]), true);
        $payload = json_decode($this->base64UrlDecode($parts[1]), true);
        $signature = $this->base64UrlDecode($parts[2]);

        $expectedSignature = hash_hmac('sha256', $parts[0] . "." . $parts[1], $this->secret_key, true);
        
        if (!hash_equals($expectedSignature, $signature)) {
            throw new Exception('Invalid signature');
        }

        if (isset($payload['exp']) && $payload['exp'] < time()) {
            throw new Exception('Token expired');
        }

        return $payload;
    }

    private function base64UrlEncode($data) {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private function base64UrlDecode($data) {
        return base64_decode(strtr($data, '-_', '+/'));
    }

    public function requireAdmin($userData) {
        if ($userData['user_type'] !== 'admin') {
            http_response_code(403);
            echo json_encode([
                'success' => false,
                'message' => 'Access denied. Admin privileges required.'
            ]);
            exit();
        }
    }
}
?>