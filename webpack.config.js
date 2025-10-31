const path = require('path'); 
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode: 'development',  // Set Webpack mode to development
    entry: './src/index.js',  // Entry point for the application
    output: {
        filename: '[name].[contenthash].js',  // Use contenthash for cache busting
        path: path.resolve(__dirname, 'dist')  // Output directory
    },
    module: {
        rules: [
            {
                test: /\.js$/,  // Apply Babel to all .js files
                exclude: /node_modules/,  // Exclude node_modules
                use: {
                    loader: 'babel-loader',  // Use Babel loader
                    options: {
                        presets: ['@babel/preset-env']  // Use @babel/preset-env to transpile modern JS
                    }
                }
            },
            {
                test: /\.css$/,  // Apply CSS loader to .css files
                use: ['style-loader', 'css-loader']  // Inject CSS into JavaScript
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: './src/template.html',  // Source template
            inject: 'body'  // Inject the script tag at the end of the body
        })
    ],
    devServer: {
        contentBase: path.resolve(__dirname, 'dist'),  // Serve files from dist
        port: 3000,  // Open server on port 3000
        hot: true,  // Enable hot module replacement (HMR)
        injectHot: true,
    }
};
