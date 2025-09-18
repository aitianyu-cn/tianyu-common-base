/**
 * @format
 * @type {import('ts-jest').JestConfigWithTsJest}
 * */

module.exports = {
    preset: "ts-jest",
    testEnvironment: "node",
    reporters: [
        "default",
        [
            "./node_modules/jest-html-reporters",
            {
                //输出页面标题
                pageTitle: "Tianyu Node.JS Common Unit Test",
                //插件将会输出的HTML报告的路径。
                publicPath: "test/__report__/unit",
                //为每个失败的测试输出详细的失败消息。
                includeFailureMsg: true,
                expand: true,
                filename: "test-report.html",
            },
        ],
    ],
    coverageDirectory: "test/__report__/coverage",
    moduleNameMapper: {
        // "^#base/(.*)$": "<rootDir>/packages/base/$1",
        // "^#modules/(.*)$": "<rootDir>/packages/modules/$1",
        // "^#handler/(.*)$": "<rootDir>/packages/handler/$1",
        // "^#interface/(.*)$": "<rootDir>/packages/interface/$1",
    },
};
