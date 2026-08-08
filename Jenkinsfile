pipeline {
    agent any
    stages {
        stage('Checkout') {
            steps {
                git branch: 'main', url: 'https://github.com/Suraj-Hulagur/jenkins-ci-demo.git'
            }
        }
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }
        stage('Running Tests') {
            steps {
                sh 'npm test'
            }
        }
        stage('Starting App') {
            steps {
                sh 'timeout 5 node server.js || true'
            }
        }
    }
}
