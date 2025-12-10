const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { runTest } = require('./runner');

const app = express();
const PORT = 8003;

app.use(cors());
app.use(bodyParser.json());

app.get('/health', (req, res) => {
    res.json({ status: 'healthy', service: 'execution-orchestrator' });
});

app.post('/execute', async (req, res) => {
    const { testCaseId, steps } = req.body;
    
    if (!steps) {
        return res.status(400).json({ error: 'Steps are required' });
    }
    
    console.log(`Received execution request for Test Case ${testCaseId}`);
    
    try {
        const result = await runTest(steps);
        res.json({
            testCaseId,
            status: result.success ? 'PASSED' : 'FAILED',
            logs: result.logs,
            duration: result.duration
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Execution Orchestrator execution on port ${PORT}`);
});
