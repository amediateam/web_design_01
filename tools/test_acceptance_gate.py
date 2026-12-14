import unittest
from acceptance_gate import evaluate
class AcceptanceTest(unittest.TestCase):
    def test_missing_pairs_fail(self):
        self.assertEqual(evaluate([])["parity"],"FAIL_OR_UNVERIFIED")
    def test_white_screen_metric_not_parity(self):
        a={"status":200,"finalPath":"/","errors":[],"failed":0,"metrics":{"headingCount":76,"links":123,"buttons":95,"images":118,"navCount":2,"scrollHeight":900,"overflow":False}}
        b={"status":200,"finalPath":"/","errors":[],"failed":0,"metrics":{"headingCount":2,"links":8,"buttons":7,"images":0,"navCount":1,"scrollHeight":900,"overflow":False}}
        r=evaluate([{"route":"/","width":390,"original":a,"reconstruction":b,"pixel_difference_percent":0.1}])
        self.assertFalse(r["results"][0]["pass"])
        self.assertTrue(r["results"][0]["checks"]["pixel_delta"])
        self.assertFalse(r["results"][0]["checks"]["images"])
    def test_missing_values_fail(self):
        r=evaluate([{"route":"/","width":390,"original":{},"reconstruction":{}}])
        self.assertFalse(r["results"][0]["pass"])
if __name__=="__main__":unittest.main()
