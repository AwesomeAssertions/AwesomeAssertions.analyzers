window.BENCHMARK_DATA = {
  "lastUpdate": 1798816064581,
  "repoUrl": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers",
  "entries": {
    "AwesomeAssertions.Analyzers Benchmark": [
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "dc5d8c62f2cb761c0ff0eb11832188bcb25921b1",
          "message": "bench: add more analyze benchmarks",
          "timestamp": "2023-11-05T21:55:49Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/247/commits/dc5d8c62f2cb761c0ff0eb11832188bcb25921b1"
        },
        "date": 1699476761904,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 3093.4755442301434,
            "unit": "ns",
            "range": "± 44.321047052345925"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2897.398562367757,
            "unit": "ns",
            "range": "± 14.81274459953059"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 11471.094288752629,
            "unit": "ns",
            "range": "± 44.529944590631736"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 10634.555742703951,
            "unit": "ns",
            "range": "± 55.28531400214883"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e3df7b7b4dfad207f8904921ddbe73219afe462b",
          "message": "run benchmark only for source repo",
          "timestamp": "2023-12-07T07:56:42Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/249/commits/e3df7b7b4dfad207f8904921ddbe73219afe462b"
        },
        "date": 1702023452025,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2931.4739061243395,
            "unit": "ns",
            "range": "± 49.18237193310831"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2872.9732472101846,
            "unit": "ns",
            "range": "± 4.194207522848932"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 11446.865768432617,
            "unit": "ns",
            "range": "± 41.84034147606641"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 10371.388119037334,
            "unit": "ns",
            "range": "± 18.02950010955623"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "60b1dda8a98014d6b47053fb07ddb52a04c8b0fa",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/60b1dda8a98014d6b47053fb07ddb52a04c8b0fa"
        },
        "date": 1702159358479,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2442.2640062059677,
            "unit": "ns",
            "range": "± 26.42815945766063"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2288.212234242757,
            "unit": "ns",
            "range": "± 16.362857579320277"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9372.039095365084,
            "unit": "ns",
            "range": "± 34.899287598511485"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8303.02335917155,
            "unit": "ns",
            "range": "± 76.39288084607477"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "aae551eb77202c6389f99b923aafd4793b6f9d66",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/aae551eb77202c6389f99b923aafd4793b6f9d66"
        },
        "date": 1702185287083,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2539.7385234832764,
            "unit": "ns",
            "range": "± 39.64576972864553"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2374.5675155639647,
            "unit": "ns",
            "range": "± 9.408408823044855"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8964.607944781963,
            "unit": "ns",
            "range": "± 34.542929901177686"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8802.939758300781,
            "unit": "ns",
            "range": "± 62.36470241237086"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d69900882f7b32bb6a1958a4e82d75004b99e34e",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/d69900882f7b32bb6a1958a4e82d75004b99e34e"
        },
        "date": 1702185360016,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2433.4287766676684,
            "unit": "ns",
            "range": "± 14.123916101200264"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2297.9098065694175,
            "unit": "ns",
            "range": "± 2.557013360666926"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9456.97709437779,
            "unit": "ns",
            "range": "± 11.732811755449044"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8117.465515136719,
            "unit": "ns",
            "range": "± 33.62042951060611"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b94d586990ea4a5a64eb5fad9574689ff593690a",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/b94d586990ea4a5a64eb5fad9574689ff593690a"
        },
        "date": 1702186590885,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2405.330012981708,
            "unit": "ns",
            "range": "± 15.87659792498857"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2266.43930943807,
            "unit": "ns",
            "range": "± 15.839067453275751"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8704.296216837565,
            "unit": "ns",
            "range": "± 33.845061624971635"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8117.248678843181,
            "unit": "ns",
            "range": "± 21.64668320545194"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "653d4b003a456b1f937a32f01e9ce765d42b9a9e",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/653d4b003a456b1f937a32f01e9ce765d42b9a9e"
        },
        "date": 1702186687730,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2322.0136868403506,
            "unit": "ns",
            "range": "± 14.335859646686941"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2214.102061051589,
            "unit": "ns",
            "range": "± 5.500173144484237"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8626.475448608398,
            "unit": "ns",
            "range": "± 54.463496042970164"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8461.706831614176,
            "unit": "ns",
            "range": "± 17.569468579392908"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "1eb392a5096d0ab016d7be895fe7891a3593dd41",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/1eb392a5096d0ab016d7be895fe7891a3593dd41"
        },
        "date": 1702187035234,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2563.6474964435283,
            "unit": "ns",
            "range": "± 26.283430797998793"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2237.2454223632812,
            "unit": "ns",
            "range": "± 14.17941378967504"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8927.013430786134,
            "unit": "ns",
            "range": "± 60.04064807180795"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8423.397113506611,
            "unit": "ns",
            "range": "± 23.800065452593447"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "c2c45092fc28e82b8b9f83a03d026e831d9185fc",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/c2c45092fc28e82b8b9f83a03d026e831d9185fc"
        },
        "date": 1702187651884,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2345.05824807974,
            "unit": "ns",
            "range": "± 19.362545335411582"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2230.091217549642,
            "unit": "ns",
            "range": "± 18.27276117296772"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8545.116630045573,
            "unit": "ns",
            "range": "± 65.85263446500369"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7897.921704101563,
            "unit": "ns",
            "range": "± 63.65035744914327"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "fde81f125241e6ebda8fb1d1cf301858607b7208",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/fde81f125241e6ebda8fb1d1cf301858607b7208"
        },
        "date": 1702188210393,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2315.0783136807954,
            "unit": "ns",
            "range": "± 34.320935708354796"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2251.2767378000112,
            "unit": "ns",
            "range": "± 3.911802596411647"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9017.246697998047,
            "unit": "ns",
            "range": "± 65.77341453637783"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8468.917352294922,
            "unit": "ns",
            "range": "± 62.82924089623958"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ec4b5b4288632b5a88ca390192e16c4a2720fbd0",
          "message": "introduce single CollectionAnalyzer for collection assertions",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/251/commits/ec4b5b4288632b5a88ca390192e16c4a2720fbd0"
        },
        "date": 1702232700522,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2418.238319651286,
            "unit": "ns",
            "range": "± 36.32308209383352"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2209.0089510599773,
            "unit": "ns",
            "range": "± 13.676159391911444"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8575.755012003581,
            "unit": "ns",
            "range": "± 62.48677900016816"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8389.183068847657,
            "unit": "ns",
            "range": "± 21.593005513844464"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "3fb5207940b978418020292d1b1de75ef28c645d",
          "message": "250 use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/3fb5207940b978418020292d1b1de75ef28c645d"
        },
        "date": 1702357180429,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2297.6151390075684,
            "unit": "ns",
            "range": "± 13.045973117083644"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2252.9456758499146,
            "unit": "ns",
            "range": "± 4.761403421325802"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9221.128402709961,
            "unit": "ns",
            "range": "± 68.75611649352187"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8515.279646737235,
            "unit": "ns",
            "range": "± 58.42088272358465"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "7b28549fe88a223a7a91c36eb8afbcbe4f02b377",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/7b28549fe88a223a7a91c36eb8afbcbe4f02b377"
        },
        "date": 1702361371609,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2336.232214518956,
            "unit": "ns",
            "range": "± 30.89409364713268"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2268.938804880778,
            "unit": "ns",
            "range": "± 15.115837059214437"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8824.809182739258,
            "unit": "ns",
            "range": "± 66.70570231006138"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8503.377904619489,
            "unit": "ns",
            "range": "± 12.96276393075602"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4df8a0e5fd4bddda03a7f404f4247e5fdbfb290a",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/4df8a0e5fd4bddda03a7f404f4247e5fdbfb290a"
        },
        "date": 1702362679658,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2277.664328061617,
            "unit": "ns",
            "range": "± 12.952970219074604"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2189.868552207947,
            "unit": "ns",
            "range": "± 5.429745258522042"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8781.350456237793,
            "unit": "ns",
            "range": "± 28.654924855771057"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8601.45209757487,
            "unit": "ns",
            "range": "± 8.86575602521542"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "dcb70bc07eaaca09a28088660a593d9892d9eabb",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/dcb70bc07eaaca09a28088660a593d9892d9eabb"
        },
        "date": 1702362756396,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2416.207248687744,
            "unit": "ns",
            "range": "± 11.145763103216964"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2215.6974884668984,
            "unit": "ns",
            "range": "± 2.559779474082245"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9225.581467764718,
            "unit": "ns",
            "range": "± 35.97208478658675"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8538.60294189453,
            "unit": "ns",
            "range": "± 60.12864690956487"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "838dde94dfebf1d13e205d39fbb71f20447ca781",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/838dde94dfebf1d13e205d39fbb71f20447ca781"
        },
        "date": 1702362889850,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2353.885212824895,
            "unit": "ns",
            "range": "± 10.92399483084828"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2198.1307482038223,
            "unit": "ns",
            "range": "± 7.421248373116297"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8799.109817504883,
            "unit": "ns",
            "range": "± 23.986264894936763"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8537.841876220704,
            "unit": "ns",
            "range": "± 58.019276068067434"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "9b593fe0a3c6464d35487897fbd1b0e26aa7a925",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/9b593fe0a3c6464d35487897fbd1b0e26aa7a925"
        },
        "date": 1702368852641,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2301.9055361066544,
            "unit": "ns",
            "range": "± 18.970114712894254"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2212.734337439904,
            "unit": "ns",
            "range": "± 4.898066472923591"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8864.28312479655,
            "unit": "ns",
            "range": "± 67.97945273751641"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8761.724053955078,
            "unit": "ns",
            "range": "± 58.96390640208716"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "c6e73fb788b0b4d7005c97d4d9f6e8295dc5573a",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/c6e73fb788b0b4d7005c97d4d9f6e8295dc5573a"
        },
        "date": 1702458415622,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2389.394884109497,
            "unit": "ns",
            "range": "± 13.178402803513746"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2268.551579284668,
            "unit": "ns",
            "range": "± 16.459684337492963"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8769.296860758464,
            "unit": "ns",
            "range": "± 63.410519723033154"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8508.032796223959,
            "unit": "ns",
            "range": "± 14.51901325565751"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "6c412806462648b41016c528f03f79e5e4a940ba",
          "message": "better visibility for mstest discovery",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/253/commits/6c412806462648b41016c528f03f79e5e4a940ba"
        },
        "date": 1702459456573,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2429.465788269043,
            "unit": "ns",
            "range": "± 43.70201984367215"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2294.2673853556316,
            "unit": "ns",
            "range": "± 15.145796632987622"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8966.203701019287,
            "unit": "ns",
            "range": "± 15.521769417086547"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8453.882658822196,
            "unit": "ns",
            "range": "± 39.78517751756337"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "26e3ebc670e535f8454dbf35e28dd4ca70726548",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/26e3ebc670e535f8454dbf35e28dd4ca70726548"
        },
        "date": 1702459991546,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2331.472250529698,
            "unit": "ns",
            "range": "± 23.76327290430182"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2292.9902267456055,
            "unit": "ns",
            "range": "± 17.247076459516634"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9246.295627848307,
            "unit": "ns",
            "range": "± 117.05259666327761"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7967.220368605394,
            "unit": "ns",
            "range": "± 12.27232722062187"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4d91d2c77876e20d5eb5747c057f908cef87ce57",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/4d91d2c77876e20d5eb5747c057f908cef87ce57"
        },
        "date": 1702460287068,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2457.3885304377627,
            "unit": "ns",
            "range": "± 17.19737262293526"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2227.745776249812,
            "unit": "ns",
            "range": "± 3.9596313274784087"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8762.59186299642,
            "unit": "ns",
            "range": "± 18.605378294310597"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7949.242888132731,
            "unit": "ns",
            "range": "± 14.274890165687596"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "54832b8081d7e19698870f4555d8b1740139c82e",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/54832b8081d7e19698870f4555d8b1740139c82e"
        },
        "date": 1702463865277,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2384.928123474121,
            "unit": "ns",
            "range": "± 36.723990313720364"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2220.408935546875,
            "unit": "ns",
            "range": "± 15.104075398356272"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9265.390298461914,
            "unit": "ns",
            "range": "± 61.53976473385819"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8172.769759114583,
            "unit": "ns",
            "range": "± 67.71165208968894"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a8a491c2146edb80db7622306a1d47aedf8ac17b",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/a8a491c2146edb80db7622306a1d47aedf8ac17b"
        },
        "date": 1702464294621,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2427.9201425824845,
            "unit": "ns",
            "range": "± 49.98708427482083"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2213.652898243495,
            "unit": "ns",
            "range": "± 3.807497262356304"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8863.997492109027,
            "unit": "ns",
            "range": "± 37.586225934113315"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8142.933284214565,
            "unit": "ns",
            "range": "± 28.274441451255424"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b8902029d7f37ebbd9fdff9d6c1d173f4938c720",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/b8902029d7f37ebbd9fdff9d6c1d173f4938c720"
        },
        "date": 1702466998632,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2380.7652975383558,
            "unit": "ns",
            "range": "± 51.392729015227474"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2275.7005694707236,
            "unit": "ns",
            "range": "± 5.120760006188996"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9106.695062909808,
            "unit": "ns",
            "range": "± 36.6847967921616"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8000.195697239467,
            "unit": "ns",
            "range": "± 50.437794075945504"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4ea659f18930524e418dd0e552d0c5ed48ea2044",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/4ea659f18930524e418dd0e552d0c5ed48ea2044"
        },
        "date": 1702473880792,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2376.4128262446475,
            "unit": "ns",
            "range": "± 18.489851390523263"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2248.9242856343585,
            "unit": "ns",
            "range": "± 13.569018556755678"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8622.498329671223,
            "unit": "ns",
            "range": "± 54.56586214064616"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8505.525805664063,
            "unit": "ns",
            "range": "± 70.48989795979621"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "5acc9d72f8518ab567d5fbf92b6169bf4580d924",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/5acc9d72f8518ab567d5fbf92b6169bf4580d924"
        },
        "date": 1702480830262,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2274.8842552730016,
            "unit": "ns",
            "range": "± 15.901793685655786"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2212.4509239196777,
            "unit": "ns",
            "range": "± 5.843226726726049"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8525.977824619838,
            "unit": "ns",
            "range": "± 10.28612720959514"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7903.59069925944,
            "unit": "ns",
            "range": "± 65.1238494751987"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b0b49f2a3da4fb1fdd5828bd95902e41c287f3e1",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/b0b49f2a3da4fb1fdd5828bd95902e41c287f3e1"
        },
        "date": 1702483097578,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2302.1807289123535,
            "unit": "ns",
            "range": "± 7.489112800292914"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2193.8831810584434,
            "unit": "ns",
            "range": "± 5.608812320578085"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8869.017450968424,
            "unit": "ns",
            "range": "± 16.42162944895904"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8832.012319946289,
            "unit": "ns",
            "range": "± 12.736467653925827"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "54bba06d9c48d3fbd050f6c8a061991057fec6d3",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/54bba06d9c48d3fbd050f6c8a061991057fec6d3"
        },
        "date": 1702483153232,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2397.0231778462726,
            "unit": "ns",
            "range": "± 39.76825624863672"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2244.550934927804,
            "unit": "ns",
            "range": "± 12.99568636133682"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8941.062725067139,
            "unit": "ns",
            "range": "± 16.193132391987852"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7763.00780359904,
            "unit": "ns",
            "range": "± 5.689151009319529"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "8776b189f8be0fd1158da4e06ddc26943e5d72a0",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/8776b189f8be0fd1158da4e06ddc26943e5d72a0"
        },
        "date": 1702483388479,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2331.0532629830495,
            "unit": "ns",
            "range": "± 28.998295244050215"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2172.2917922973634,
            "unit": "ns",
            "range": "± 16.12317912390301"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 9119.16069539388,
            "unit": "ns",
            "range": "± 60.814304808764184"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7795.364473978679,
            "unit": "ns",
            "range": "± 12.008867465983844"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f58271a0ae7b989d7c03dad24fbd40209694cc1d",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/f58271a0ae7b989d7c03dad24fbd40209694cc1d"
        },
        "date": 1702483446587,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2252.4537118765024,
            "unit": "ns",
            "range": "± 15.19407360181664"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2194.7094347817556,
            "unit": "ns",
            "range": "± 3.222975195003306"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8864.20558420817,
            "unit": "ns",
            "range": "± 15.99370951696083"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8330.799846942607,
            "unit": "ns",
            "range": "± 14.692145939406862"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "9ea898af0406b0144629e2c882ca76af30815bed",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/9ea898af0406b0144629e2c882ca76af30815bed"
        },
        "date": 1702489036686,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2285.660134379069,
            "unit": "ns",
            "range": "± 12.868746069561197"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2301.409734285795,
            "unit": "ns",
            "range": "± 22.58850023803092"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8831.345645359585,
            "unit": "ns",
            "range": "± 43.58250901671128"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7907.450140816824,
            "unit": "ns",
            "range": "± 65.36318603189072"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e8d05d133e69341e18b7114802c3e987ccbd7118",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/e8d05d133e69341e18b7114802c3e987ccbd7118"
        },
        "date": 1702490623079,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2425.5437046686807,
            "unit": "ns",
            "range": "± 15.320014618751209"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2250.540009053548,
            "unit": "ns",
            "range": "± 20.682024925553772"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8728.443337758383,
            "unit": "ns",
            "range": "± 16.235422393402427"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7771.091327921549,
            "unit": "ns",
            "range": "± 62.8809579054182"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2bba82a2e0644eefd08fefa797303acb3ec2e0e3",
          "message": "use single analyzer for fluentassertions tips - collections",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/252/commits/2bba82a2e0644eefd08fefa797303acb3ec2e0e3"
        },
        "date": 1702491282179,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2300.5275934659517,
            "unit": "ns",
            "range": "± 18.51265207019118"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2191.928186416626,
            "unit": "ns",
            "range": "± 15.11358394744566"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8730.426052386943,
            "unit": "ns",
            "range": "± 23.715613222787315"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8196.559748331705,
            "unit": "ns",
            "range": "± 56.2529016824748"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "54c0c44d2945b63a77e7a2cea8c477d147606958",
          "message": "add more test cases for collection types",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/254/commits/54c0c44d2945b63a77e7a2cea8c477d147606958"
        },
        "date": 1702535120292,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2222.298542567662,
            "unit": "ns",
            "range": "± 11.274095427491407"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2185.895982615153,
            "unit": "ns",
            "range": "± 15.101808558514533"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8246.806396484375,
            "unit": "ns",
            "range": "± 19.952675039250543"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7714.998162587483,
            "unit": "ns",
            "range": "± 8.642020507763533"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "de348c01ed576abef0bb78c68174ceaaeb1d958d",
          "message": "Remove collections dead code",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/255/commits/de348c01ed576abef0bb78c68174ceaaeb1d958d"
        },
        "date": 1702535634569,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2267.78002841656,
            "unit": "ns",
            "range": "± 20.495031529561892"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2157.8786784580775,
            "unit": "ns",
            "range": "± 11.46400136030741"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8772.245696004231,
            "unit": "ns",
            "range": "± 70.01715537062506"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7694.300001780192,
            "unit": "ns",
            "range": "± 8.430492469490273"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "da520a3f4436a33ded439cd8be7bf79a23263921",
          "message": "Use specific message for code fixes",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/256/commits/da520a3f4436a33ded439cd8be7bf79a23263921"
        },
        "date": 1702589050516,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2366.3059616088867,
            "unit": "ns",
            "range": "± 12.883863723953253"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2554.46567586263,
            "unit": "ns",
            "range": "± 12.882700686259492"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8278.68323810284,
            "unit": "ns",
            "range": "± 49.14452400414012"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8786.329677327474,
            "unit": "ns",
            "range": "± 77.51048407174636"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "bfa168c396015d4ccc362f523f62ee554832c9ba",
          "message": "Use specific message for code fixes",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/256/commits/bfa168c396015d4ccc362f523f62ee554832c9ba"
        },
        "date": 1702626700123,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2509.629727681478,
            "unit": "ns",
            "range": "± 11.113429595180882"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2170.057949701945,
            "unit": "ns",
            "range": "± 2.3419516689135635"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8912.30296122233,
            "unit": "ns",
            "range": "± 59.46722729146358"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8169.960355486189,
            "unit": "ns",
            "range": "± 9.017171948767512"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "62a876dbdcc6d52502696b85163269054c1014ea",
          "message": "cleanup FluentAssertionsOperationAnalyzer",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/257/commits/62a876dbdcc6d52502696b85163269054c1014ea"
        },
        "date": 1702633067309,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2223.7154532212476,
            "unit": "ns",
            "range": "± 18.847871690044524"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2143.2629400889077,
            "unit": "ns",
            "range": "± 3.771711742319965"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 10095.533250935872,
            "unit": "ns",
            "range": "± 72.05412824362129"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7679.153382364909,
            "unit": "ns",
            "range": "± 66.71223934310399"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0a83dd02300f4fc8c8882d21ef7af9c265978e11",
          "message": "fix NumericShouldBeInRange CodeFix",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/258/commits/0a83dd02300f4fc8c8882d21ef7af9c265978e11"
        },
        "date": 1702639233349,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2314.203120640346,
            "unit": "ns",
            "range": "± 22.829072746274274"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2204.40620803833,
            "unit": "ns",
            "range": "± 15.612888536387112"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8275.4855275472,
            "unit": "ns",
            "range": "± 58.51667980749509"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7693.312128339495,
            "unit": "ns",
            "range": "± 7.6157182149981395"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e834dc2aa92e5d3199c8c57d294a0356c77d09c0",
          "message": "feat: Migrate numerics to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/259/commits/e834dc2aa92e5d3199c8c57d294a0356c77d09c0"
        },
        "date": 1702639521109,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2224.8156741460166,
            "unit": "ns",
            "range": "± 9.710544091059255"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2033.4730205535889,
            "unit": "ns",
            "range": "± 7.326504369182557"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8192.648977426383,
            "unit": "ns",
            "range": "± 28.230518104036793"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8082.658171081543,
            "unit": "ns",
            "range": "± 61.92143159858841"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d86fc7bd5e4d0a27c1adda1ba780ac251894959f",
          "message": "Migrate String to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/260/commits/d86fc7bd5e4d0a27c1adda1ba780ac251894959f"
        },
        "date": 1702745287191,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2040.46432358878,
            "unit": "ns",
            "range": "± 25.161245163253064"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1923.9939531179575,
            "unit": "ns",
            "range": "± 4.871858037424681"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7283.088627115885,
            "unit": "ns",
            "range": "± 27.2937177724648"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6978.559045410157,
            "unit": "ns",
            "range": "± 37.28735238755638"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "704d18dfbeeab5ebfc7c6b44470636ac8182085a",
          "message": "Migrate String to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/260/commits/704d18dfbeeab5ebfc7c6b44470636ac8182085a"
        },
        "date": 1702745814481,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2093.003311246984,
            "unit": "ns",
            "range": "± 113.05700833544844"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1877.002797762553,
            "unit": "ns",
            "range": "± 27.49885231888134"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 8226.3433096367,
            "unit": "ns",
            "range": "± 356.46616588537955"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7376.299605069095,
            "unit": "ns",
            "range": "± 366.7421239897923"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b3230f911ec441395369ee81de960db1d391ffc0",
          "message": "Cleanup FluentAssertionsCodeFix",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/261/commits/b3230f911ec441395369ee81de960db1d391ffc0"
        },
        "date": 1702748829952,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1897.4608893761267,
            "unit": "ns",
            "range": "± 12.30707759419769"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1850.4289354960124,
            "unit": "ns",
            "range": "± 7.484505396052239"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6922.838150024414,
            "unit": "ns",
            "range": "± 36.08596464053586"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6945.263539995466,
            "unit": "ns",
            "range": "± 17.15741186687247"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d961df9a16d9150b8b7cdc45bfcfd7745b1766cd",
          "message": "Devops/ci caching",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/262/commits/d961df9a16d9150b8b7cdc45bfcfd7745b1766cd"
        },
        "date": 1702749935285,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1893.6890610286168,
            "unit": "ns",
            "range": "± 23.195890333514566"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1878.031622341701,
            "unit": "ns",
            "range": "± 11.004900378696494"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7251.5336336408345,
            "unit": "ns",
            "range": "± 7.981691367328894"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6994.293945821127,
            "unit": "ns",
            "range": "± 36.11622798658052"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4bea6785676d25b5ec4826b0e0a8a17da15447a5",
          "message": "Devops/ci caching",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/262/commits/4bea6785676d25b5ec4826b0e0a8a17da15447a5"
        },
        "date": 1702750565299,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1919.8915585109166,
            "unit": "ns",
            "range": "± 33.217472276370756"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2094.507744598389,
            "unit": "ns",
            "range": "± 12.069498460306212"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6943.808852640787,
            "unit": "ns",
            "range": "± 34.08119401961471"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6589.130489095052,
            "unit": "ns",
            "range": "± 39.82880531647962"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "df8f50c6d938022f8515d4b3443587127ac93191",
          "message": "Devops/ci caching",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/262/commits/df8f50c6d938022f8515d4b3443587127ac93191"
        },
        "date": 1702757223777,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1944.9518264134724,
            "unit": "ns",
            "range": "± 3.9794069913526986"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1920.9850187301636,
            "unit": "ns",
            "range": "± 4.442165007947478"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7302.301832580566,
            "unit": "ns",
            "range": "± 40.88582357805394"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6586.5056889851885,
            "unit": "ns",
            "range": "± 37.86194279820837"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "df8f50c6d938022f8515d4b3443587127ac93191",
          "message": "Devops/ci caching",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/262/commits/df8f50c6d938022f8515d4b3443587127ac93191"
        },
        "date": 1702759470829,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 2025.1846155439105,
            "unit": "ns",
            "range": "± 12.390241633953872"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1926.6332532246909,
            "unit": "ns",
            "range": "± 16.388648552031526"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 7312.954411315918,
            "unit": "ns",
            "range": "± 41.62118218630323"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6958.3409679957795,
            "unit": "ns",
            "range": "± 23.789297668542645"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "950f8e3bd92b45344a8a9bd79e67965843a0116f",
          "message": "feat: Migrate dictionary to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/263/commits/950f8e3bd92b45344a8a9bd79e67965843a0116f"
        },
        "date": 1702798839490,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1837.609140141805,
            "unit": "ns",
            "range": "± 19.500859256797327"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1712.574543271746,
            "unit": "ns",
            "range": "± 3.42719814784935"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6295.704075622559,
            "unit": "ns",
            "range": "± 27.616315512887926"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 5909.435714134803,
            "unit": "ns",
            "range": "± 4.581159201012502"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "68d25de5e085ce9ae347e78833fc9cb7ad7efbc2",
          "message": "feat: Migrate dictionary to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/263/commits/68d25de5e085ce9ae347e78833fc9cb7ad7efbc2"
        },
        "date": 1702799957918,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1798.796778678894,
            "unit": "ns",
            "range": "± 9.588193153132462"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1707.8982489267985,
            "unit": "ns",
            "range": "± 15.505435692496532"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6629.54322458903,
            "unit": "ns",
            "range": "± 38.87320274424204"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6335.829008483886,
            "unit": "ns",
            "range": "± 44.54164545624401"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2fdf6fa05a82a250565273892714ec28549af1de",
          "message": "feat: Migrate dictionary to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/263/commits/2fdf6fa05a82a250565273892714ec28549af1de"
        },
        "date": 1702800296164,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1790.6598219190325,
            "unit": "ns",
            "range": "± 19.651280564034654"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1690.9572793415614,
            "unit": "ns",
            "range": "± 6.90787551122333"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6238.380728040423,
            "unit": "ns",
            "range": "± 29.42646791027932"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6042.6581627982005,
            "unit": "ns",
            "range": "± 25.298003961423003"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "eb5f1e91b394f8abb4cc114032c0d287f7959776",
          "message": "feat: Migrate dictionary to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/263/commits/eb5f1e91b394f8abb4cc114032c0d287f7959776"
        },
        "date": 1702800602425,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1768.5623915536064,
            "unit": "ns",
            "range": "± 24.530182451416447"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1831.0359121958415,
            "unit": "ns",
            "range": "± 7.470562575568381"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6258.283530171712,
            "unit": "ns",
            "range": "± 35.994172562581774"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 5947.6112632751465,
            "unit": "ns",
            "range": "± 37.09246004964853"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "9349fc57634daa1283f2a6fd2d23bcc22cce3f6c",
          "message": "feat: migrate exceptions to IOperation",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/264/commits/9349fc57634daa1283f2a6fd2d23bcc22cce3f6c"
        },
        "date": 1702877425610,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1814.3675188337054,
            "unit": "ns",
            "range": "± 22.506931639499815"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1659.2757241566976,
            "unit": "ns",
            "range": "± 9.777222960538408"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6408.410837809245,
            "unit": "ns",
            "range": "± 38.926466770568545"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6014.7503169133115,
            "unit": "ns",
            "range": "± 10.330677324268477"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "91a189bfc5a579b4795515a040304fee77735434",
          "message": "chore: analyzer cleanups",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/265/commits/91a189bfc5a579b4795515a040304fee77735434"
        },
        "date": 1702879983879,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1743.6490129324106,
            "unit": "ns",
            "range": "± 16.692780854040706"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1697.3107091585796,
            "unit": "ns",
            "range": "± 2.670303415392862"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6402.10075378418,
            "unit": "ns",
            "range": "± 34.10742239410995"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6121.724740600586,
            "unit": "ns",
            "range": "± 34.438654614575476"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ef4397a7a8768951aff77b12d7fd2f4a5d68d5e8",
          "message": "tests: generate test project as DynamicallyLinkedLibrary",
          "timestamp": "2023-12-08T08:19:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/266/commits/ef4397a7a8768951aff77b12d7fd2f4a5d68d5e8"
        },
        "date": 1702966358691,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1772.5716090202332,
            "unit": "ns",
            "range": "± 11.229851694177365"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1727.1437390645344,
            "unit": "ns",
            "range": "± 8.044013103398978"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6092.316492353167,
            "unit": "ns",
            "range": "± 33.368647510017894"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6179.713834635417,
            "unit": "ns",
            "range": "± 32.341723064617284"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "38bffd77dc7256749b53ac1b3206fd1683c5790d",
          "message": "tests: introduce API for creating complex test projects",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/267/commits/38bffd77dc7256749b53ac1b3206fd1683c5790d"
        },
        "date": 1703066012499,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1865.1333005269369,
            "unit": "ns",
            "range": "± 24.853898174784234"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1646.3029199600219,
            "unit": "ns",
            "range": "± 9.862582220171992"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6075.7271405733545,
            "unit": "ns",
            "range": "± 8.940362087955046"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 1016.6429967146653,
            "unit": "ns",
            "range": "± 1.5671702206683145"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b20ba7c7047517d02bdd0eed26f1585e1b45070c",
          "message": "chore: Cleanup unused Constants",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/268/commits/b20ba7c7047517d02bdd0eed26f1585e1b45070c"
        },
        "date": 1703068329316,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1814.0672766367595,
            "unit": "ns",
            "range": "± 28.61986350973253"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1762.836054288424,
            "unit": "ns",
            "range": "± 4.915126762816792"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 6420.453242962177,
            "unit": "ns",
            "range": "± 3.980744704428725"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 1075.3744797706604,
            "unit": "ns",
            "range": "± 2.090890476698078"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "db98175c4a95e02eec9c8c7f1632d2c1d5debfd7",
          "message": "feat: Migrate MsTest to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/269/commits/db98175c4a95e02eec9c8c7f1632d2c1d5debfd7"
        },
        "date": 1703165105889,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1414.0006715456645,
            "unit": "ns",
            "range": "± 11.082016711064643"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1386.225154069754,
            "unit": "ns",
            "range": "± 1.9711169338734282"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 5338.680629185268,
            "unit": "ns",
            "range": "± 10.100583902312618"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 903.4766637361967,
            "unit": "ns",
            "range": "± 2.297117108554026"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2028e6bebdeef25e491988c4ecc2f1f69da4ab51",
          "message": "feat: Migrate MsTest to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/269/commits/2028e6bebdeef25e491988c4ecc2f1f69da4ab51"
        },
        "date": 1703172298043,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1398.6607032922598,
            "unit": "ns",
            "range": "± 11.073639684932353"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1401.8295764923096,
            "unit": "ns",
            "range": "± 9.658486869355274"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 4985.367088953654,
            "unit": "ns",
            "range": "± 5.949831382504738"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 889.0374745686848,
            "unit": "ns",
            "range": "± 4.2511351591058135"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "aea9a27bc8e8013f524747721065a01f7feb53fb",
          "message": "feat: Migrate MsTest to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/269/commits/aea9a27bc8e8013f524747721065a01f7feb53fb"
        },
        "date": 1703175299193,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1518.0227946043015,
            "unit": "ns",
            "range": "± 28.633378950331114"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1352.1133651733398,
            "unit": "ns",
            "range": "± 4.249440311776767"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 5228.666276550293,
            "unit": "ns",
            "range": "± 50.07929876905351"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 863.2713618278503,
            "unit": "ns",
            "range": "± 2.2066828525742324"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "aac3354685e43b96990043eb3840e878f05ade53",
          "message": "feat: Migrate MsTest to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/269/commits/aac3354685e43b96990043eb3840e878f05ade53"
        },
        "date": 1703199069293,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1455.2670667966206,
            "unit": "ns",
            "range": "± 9.147957049104706"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1376.611595026652,
            "unit": "ns",
            "range": "± 2.3497358684374623"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 4980.7367418729345,
            "unit": "ns",
            "range": "± 20.68823150975235"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 853.6565300396511,
            "unit": "ns",
            "range": "± 2.4745225165053877"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4d4aa3ef7e7a90100f1d3b03d5f90ede59efd328",
          "message": "feat: Migrate MsTest to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/269/commits/4d4aa3ef7e7a90100f1d3b03d5f90ede59efd328"
        },
        "date": 1703232681746,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1590.5065010615758,
            "unit": "ns",
            "range": "± 7.715911948897217"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1385.7957946232386,
            "unit": "ns",
            "range": "± 1.953111344848768"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 5192.919651794434,
            "unit": "ns",
            "range": "± 34.637608178869655"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 850.8287988026937,
            "unit": "ns",
            "range": "± 3.6259991822074555"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "248da85d48c4cbdcd213b0a2ab12450099f08d4a",
          "message": "feat: Migrate MsTest to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/269/commits/248da85d48c4cbdcd213b0a2ab12450099f08d4a"
        },
        "date": 1703234901764,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1296.1444372449603,
            "unit": "ns",
            "range": "± 15.982652096955642"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1286.7755107879639,
            "unit": "ns",
            "range": "± 1.6827124378046954"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 4467.643540064494,
            "unit": "ns",
            "range": "± 11.008639027929572"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 784.4667890071869,
            "unit": "ns",
            "range": "± 1.4891941783246696"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "23feb20987fd1dbceb79e6ea34f1fc70389aeb5c",
          "message": "feat: Migrate MsTest to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/269/commits/23feb20987fd1dbceb79e6ea34f1fc70389aeb5c"
        },
        "date": 1703237030785,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 1026.2420073917933,
            "unit": "ns",
            "range": "± 17.2268172920532"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 989.4558373769124,
            "unit": "ns",
            "range": "± 8.793831516753253"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 3432.1535135904946,
            "unit": "ns",
            "range": "± 22.821127889027828"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 624.4500049908955,
            "unit": "ns",
            "range": "± 3.4617009064268087"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b40ae3ab07eecc266d1110c1d28d0d3c8d23ac18",
          "message": "feat: Migrate xunit to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/270/commits/b40ae3ab07eecc266d1110c1d28d0d3c8d23ac18"
        },
        "date": 1703489488320,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 428.81530098120373,
            "unit": "ns",
            "range": "± 0.3968464098946078"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 417.4876962389265,
            "unit": "ns",
            "range": "± 1.063103758037222"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 984.4594475672795,
            "unit": "ns",
            "range": "± 2.193386483052329"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 286.3844975508176,
            "unit": "ns",
            "range": "± 1.2942524795535135"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "464262b10feb5d75e45dad6f7c1ebff84c5c8df8",
          "message": "chore: cleanup dead code",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/271/commits/464262b10feb5d75e45dad6f7c1ebff84c5c8df8"
        },
        "date": 1703490206912,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 454.6350525856018,
            "unit": "ns",
            "range": "± 5.561789699087129"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 407.8870310386022,
            "unit": "ns",
            "range": "± 0.6695703233051987"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 972.1911536852518,
            "unit": "ns",
            "range": "± 1.9430974246410448"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 276.50288312775746,
            "unit": "ns",
            "range": "± 0.9069556568702273"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "35ebe3fa53ce28d574e1c64806826cf659616fe9",
          "message": "feat: Migrate equals to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/272/commits/35ebe3fa53ce28d574e1c64806826cf659616fe9"
        },
        "date": 1703526947193,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 433.00693298067364,
            "unit": "ns",
            "range": "± 14.074772573844585"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 276.49225011238684,
            "unit": "ns",
            "range": "± 7.5399623520312185"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 898.3076877593994,
            "unit": "ns",
            "range": "± 13.445697771741175"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 286.04533636569977,
            "unit": "ns",
            "range": "± 6.357281259279716"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4dc517428f85706225ffe7901c0d9127c5ad2eae",
          "message": "chore: cleanup dead code",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/273/commits/4dc517428f85706225ffe7901c0d9127c5ad2eae"
        },
        "date": 1703527993180,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 392.04603044192,
            "unit": "ns",
            "range": "± 9.756063466945516"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 276.7167443888528,
            "unit": "ns",
            "range": "± 4.737600443904034"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 881.779438316822,
            "unit": "ns",
            "range": "± 16.795383972994767"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.92363612992423,
            "unit": "ns",
            "range": "± 4.298307844838778"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "7fbf426ae75338db761e746f05de24b79f93e30c",
          "message": "feature: improve numeric assertions",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/275/commits/7fbf426ae75338db761e746f05de24b79f93e30c"
        },
        "date": 1703675772283,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 425.9219905989511,
            "unit": "ns",
            "range": "± 2.256845904605313"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.0543375015259,
            "unit": "ns",
            "range": "± 1.8690453636302384"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 888.8361847559611,
            "unit": "ns",
            "range": "± 4.779555047554202"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.5516639096396,
            "unit": "ns",
            "range": "± 1.1727600540146919"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "34602b335c7d6742e84a038f28de1bdf5afa3007",
          "message": "feature: improve numeric assertions",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/275/commits/34602b335c7d6742e84a038f28de1bdf5afa3007"
        },
        "date": 1703676085978,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 394.22283816337585,
            "unit": "ns",
            "range": "± 5.250189002594743"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.16726282664706,
            "unit": "ns",
            "range": "± 1.0160224088073346"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 878.1452271597726,
            "unit": "ns",
            "range": "± 3.6427794226929"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.7677855858436,
            "unit": "ns",
            "range": "± 0.7209715792491743"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "32a722380610448121860d78736fb6e30952a215",
          "message": "tests: reproduce issue #276",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/277/commits/32a722380610448121860d78736fb6e30952a215"
        },
        "date": 1703839455092,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 395.3017535026257,
            "unit": "ns",
            "range": "± 4.1971683460098825"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.6480459485735,
            "unit": "ns",
            "range": "± 1.5487447677379407"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 885.7182949611118,
            "unit": "ns",
            "range": "± 3.26871168599326"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 268.32562414805096,
            "unit": "ns",
            "range": "± 0.5159801895752593"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0b252efd238040f4cff97dd04af25beb62a18521",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/0b252efd238040f4cff97dd04af25beb62a18521"
        },
        "date": 1703845181130,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 399.0926513671875,
            "unit": "ns",
            "range": "± 4.6273822769979835"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.4091284091656,
            "unit": "ns",
            "range": "± 0.7216889872057485"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 894.5159208433969,
            "unit": "ns",
            "range": "± 3.730599552935798"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 268.38781048456826,
            "unit": "ns",
            "range": "± 2.512812616575223"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "9b5c6e56481f12299da7098c67afcef9ea4e6fe2",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/9b5c6e56481f12299da7098c67afcef9ea4e6fe2"
        },
        "date": 1703850918621,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 413.7195130586624,
            "unit": "ns",
            "range": "± 1.4673219685795371"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 271.72791655858356,
            "unit": "ns",
            "range": "± 1.6364075182414035"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 897.1605747858683,
            "unit": "ns",
            "range": "± 5.876305796791541"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 298.4271592458089,
            "unit": "ns",
            "range": "± 2.2161168479629874"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0058d0900605824f6313ff29714561c3e66794fe",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/0058d0900605824f6313ff29714561c3e66794fe"
        },
        "date": 1704276092221,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 427.18740150133766,
            "unit": "ns",
            "range": "± 6.24353816851598"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.8827345212301,
            "unit": "ns",
            "range": "± 1.6435973541271391"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 867.324328358968,
            "unit": "ns",
            "range": "± 5.007480109485336"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.98624005317686,
            "unit": "ns",
            "range": "± 2.456238011951101"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "dea7d4e31b87ea9cce70663310ba061d172be9a6",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/dea7d4e31b87ea9cce70663310ba061d172be9a6"
        },
        "date": 1704278249111,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 383.2395926438845,
            "unit": "ns",
            "range": "± 2.469662654454604"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.00528752009075,
            "unit": "ns",
            "range": "± 2.0160451225962355"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 885.2981469971793,
            "unit": "ns",
            "range": "± 3.9254730878069823"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.76845254216875,
            "unit": "ns",
            "range": "± 2.1321742070157415"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "40b8fac89301b6df248240ae40745adbf2a47154",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/40b8fac89301b6df248240ae40745adbf2a47154"
        },
        "date": 1704307448054,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 414.40685875075206,
            "unit": "ns",
            "range": "± 5.0045641668329015"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 270.5553331034524,
            "unit": "ns",
            "range": "± 0.5088116382646007"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 860.9201166788737,
            "unit": "ns",
            "range": "± 7.139969814402042"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 284.6272518818195,
            "unit": "ns",
            "range": "± 2.355301874136275"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b5b487995f486dec07eb846df05ff0d391411fc7",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/b5b487995f486dec07eb846df05ff0d391411fc7"
        },
        "date": 1704309444278,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 400.6831217606862,
            "unit": "ns",
            "range": "± 2.290354460528831"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 272.2438371522086,
            "unit": "ns",
            "range": "± 1.761185216492564"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 908.5927710533142,
            "unit": "ns",
            "range": "± 6.136261379362907"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.7616019884745,
            "unit": "ns",
            "range": "± 1.1431587742229186"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b2933a95a869b7a8c1a67f3126cc8f9551a70870",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/b2933a95a869b7a8c1a67f3126cc8f9551a70870"
        },
        "date": 1704346576839,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 398.2073345184326,
            "unit": "ns",
            "range": "± 2.1156032432019685"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.5550123964037,
            "unit": "ns",
            "range": "± 0.9370238498411105"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 874.3328492824847,
            "unit": "ns",
            "range": "± 1.603970061185656"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 273.9769460201263,
            "unit": "ns",
            "range": "± 2.1816275080642353"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "6c9a7690a569be915a8b19436f1cbdb2c7f2d730",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/6c9a7690a569be915a8b19436f1cbdb2c7f2d730"
        },
        "date": 1704347421820,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 397.20104281107587,
            "unit": "ns",
            "range": "± 2.3062801192402267"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 274.757809809276,
            "unit": "ns",
            "range": "± 0.6846587351805805"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 874.3084973335266,
            "unit": "ns",
            "range": "± 4.046303261982487"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 277.7113805611928,
            "unit": "ns",
            "range": "± 1.262732067481708"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4b5599ab19cd370c8b288314aee79db32cf60f10",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/4b5599ab19cd370c8b288314aee79db32cf60f10"
        },
        "date": 1704355660929,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 426.5929996626718,
            "unit": "ns",
            "range": "± 1.677260631303379"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.0315886815389,
            "unit": "ns",
            "range": "± 1.958911859463713"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 902.8076956612723,
            "unit": "ns",
            "range": "± 4.482691573971333"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 288.5483062426249,
            "unit": "ns",
            "range": "± 2.0063177533653613"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2f0733b52d788ab01653eaf11d0ac3b1f759b13b",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/2f0733b52d788ab01653eaf11d0ac3b1f759b13b"
        },
        "date": 1704359378458,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 393.03839201927184,
            "unit": "ns",
            "range": "± 6.2045254589412755"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 269.7977760859898,
            "unit": "ns",
            "range": "± 0.8643043158099198"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 875.3991619110108,
            "unit": "ns",
            "range": "± 3.7783806433907356"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 268.82119683424634,
            "unit": "ns",
            "range": "± 0.6758443128784345"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "214b4fe87533870d77a893c9e585131f7ad66374",
          "message": "feat: Migrate fluent assertions code-fixers to levarage IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/278/commits/214b4fe87533870d77a893c9e585131f7ad66374"
        },
        "date": 1704361264189,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 423.54882375399274,
            "unit": "ns",
            "range": "± 1.897504255712796"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.72490879467557,
            "unit": "ns",
            "range": "± 0.4436918639564636"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 912.4084138189044,
            "unit": "ns",
            "range": "± 4.905450491889147"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 282.0862787882487,
            "unit": "ns",
            "range": "± 1.7941711267627904"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "dec27b9837c456fbe361edec9dcd4819546d8dd1",
          "message": "bugfix: Do not report fluentassertion diagnostic when there is a condition expression before the Should invocation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/279/commits/dec27b9837c456fbe361edec9dcd4819546d8dd1"
        },
        "date": 1704363211557,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 400.80467480879565,
            "unit": "ns",
            "range": "± 2.6011961774060057"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.60925500209515,
            "unit": "ns",
            "range": "± 0.9116525220236792"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 919.601917775472,
            "unit": "ns",
            "range": "± 3.898686651714937"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.8121746948787,
            "unit": "ns",
            "range": "± 1.5779107321023267"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "09574a0be4d42d12d5e2eefbb884f42d997fd6dc",
          "message": "feat: Migrate NullConditionalAssertion to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/280/commits/09574a0be4d42d12d5e2eefbb884f42d997fd6dc"
        },
        "date": 1704365614283,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 383.4670766081129,
            "unit": "ns",
            "range": "± 3.624644041460688"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.30237671307157,
            "unit": "ns",
            "range": "± 1.630069128832412"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 810.7915512493679,
            "unit": "ns",
            "range": "± 8.376720043084923"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 263.8648712793986,
            "unit": "ns",
            "range": "± 2.594429405162514"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ea4c5974b81cce8290ea966d451b9777a33d9e9c",
          "message": "feat: Migrate NullConditionalAssertion to IOperation",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/280/commits/ea4c5974b81cce8290ea966d451b9777a33d9e9c"
        },
        "date": 1704365737504,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 357.7270212173462,
            "unit": "ns",
            "range": "± 1.7570159568538213"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.820791165034,
            "unit": "ns",
            "range": "± 1.6236009179365711"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 864.5569018046061,
            "unit": "ns",
            "range": "± 3.5704304635874506"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 263.6104600429535,
            "unit": "ns",
            "range": "± 0.7217071171588284"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ac6cfe5610eb406395e7d4eedd73b8071331c96d",
          "message": "feat: add xunit Assert.InRange",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/281/commits/ac6cfe5610eb406395e7d4eedd73b8071331c96d"
        },
        "date": 1704568664232,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 356.49103804997037,
            "unit": "ns",
            "range": "± 4.715003857552481"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 249.8821053845542,
            "unit": "ns",
            "range": "± 1.1702987643783258"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.8975039800008,
            "unit": "ns",
            "range": "± 4.16956847023199"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 248.07981899579366,
            "unit": "ns",
            "range": "± 2.4235552851692783"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ae6037eb4aa796d6d8a25e12cb790f790bc7ec9c",
          "message": "feat: add xunit Assert.Equivalent",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/282/commits/ae6037eb4aa796d6d8a25e12cb790f790bc7ec9c"
        },
        "date": 1704571498371,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.2180550439017,
            "unit": "ns",
            "range": "± 2.182918512527945"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.7085111141205,
            "unit": "ns",
            "range": "± 0.9935438502848432"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 787.2232040405273,
            "unit": "ns",
            "range": "± 4.883806994574052"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.19442758560183,
            "unit": "ns",
            "range": "± 1.7901380646848615"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "180c01eb25874402d09f2e587f1ec62ce2cdfc90",
          "message": "cleanup: simplify the edit-action API",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/283/commits/180c01eb25874402d09f2e587f1ec62ce2cdfc90"
        },
        "date": 1704695270694,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.33462045742914,
            "unit": "ns",
            "range": "± 3.453211956359353"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.03428756395977,
            "unit": "ns",
            "range": "± 1.5497455015921862"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 789.6139307975769,
            "unit": "ns",
            "range": "± 5.521718626380911"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 247.27674472332,
            "unit": "ns",
            "range": "± 0.7666363097554381"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "34ac524f564a2d71674c9c1fa475323d3011f493",
          "message": "137 xunit define codefixes for exceptionasserts assert.throws",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/284/commits/34ac524f564a2d71674c9c1fa475323d3011f493"
        },
        "date": 1704739133079,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.7355338505336,
            "unit": "ns",
            "range": "± 4.061228742447958"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.2614386240641,
            "unit": "ns",
            "range": "± 1.999085107504111"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 787.142684173584,
            "unit": "ns",
            "range": "± 3.927596366473502"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.060591173172,
            "unit": "ns",
            "range": "± 1.5937111958846903"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "124a098ee19a8c6b23c50ed10434c45ae0a0ef44",
          "message": "feat: Add Using directive for FluentAssertion if missing",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/285/commits/124a098ee19a8c6b23c50ed10434c45ae0a0ef44"
        },
        "date": 1704745177534,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 372.8021180947622,
            "unit": "ns",
            "range": "± 2.863083139520522"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.4114945118244,
            "unit": "ns",
            "range": "± 0.6013450887974875"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 766.8433252743313,
            "unit": "ns",
            "range": "± 4.003030632600677"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.24937908466046,
            "unit": "ns",
            "range": "± 0.6866078800253568"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "04276772570d635b7bfe74e97ae2fa99c637c977",
          "message": "chore: update benchmark pipeline",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/288/commits/04276772570d635b7bfe74e97ae2fa99c637c977"
        },
        "date": 1704882499175,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.6910263470241,
            "unit": "ns",
            "range": "± 2.4726566649829596"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.5057272275289,
            "unit": "ns",
            "range": "± 1.7413173066573226"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 790.0065416922936,
            "unit": "ns",
            "range": "± 3.8756658372722086"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.50722393989562,
            "unit": "ns",
            "range": "± 2.1328790377377613"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a8979d87b20763bd127f110ae97b06dd5b8f2f43",
          "message": "bugfix: and test for #96",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/289/commits/a8979d87b20763bd127f110ae97b06dd5b8f2f43"
        },
        "date": 1704889617653,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 360.42131549971447,
            "unit": "ns",
            "range": "± 3.1909616228584206"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.50996651649476,
            "unit": "ns",
            "range": "± 1.5378002391131684"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 771.5797550837199,
            "unit": "ns",
            "range": "± 6.61760700800461"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.2946896076202,
            "unit": "ns",
            "range": "± 3.173159350107307"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "20da3738a9df7f043f728a4b0ab388c1e3fe2755",
          "message": "bugfix: and test for #96",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/289/commits/20da3738a9df7f043f728a4b0ab388c1e3fe2755"
        },
        "date": 1704889945755,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 370.8239290373666,
            "unit": "ns",
            "range": "± 2.565550639247242"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.1736012788919,
            "unit": "ns",
            "range": "± 0.5951485881829021"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 784.3500156084697,
            "unit": "ns",
            "range": "± 5.980750424322119"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.8655739564162,
            "unit": "ns",
            "range": "± 0.24160663731005658"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "14ce0fdaa4bf9c6717ee314793f522f376da9a24",
          "message": "feat: add nunit boolean assertions",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/291/commits/14ce0fdaa4bf9c6717ee314793f522f376da9a24"
        },
        "date": 1705255353294,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 388.1261967695676,
            "unit": "ns",
            "range": "± 3.0311524317557126"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 244.996452242136,
            "unit": "ns",
            "range": "± 4.6738229296363105"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 752.8765154520671,
            "unit": "ns",
            "range": "± 6.471372736835135"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 249.51373837788898,
            "unit": "ns",
            "range": "± 3.8024024117100774"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a391d11444c4bbc6d3eedf2a1845a8c3231f083e",
          "message": "bugfix: fix issue 290",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/292/commits/a391d11444c4bbc6d3eedf2a1845a8c3231f083e"
        },
        "date": 1705303326903,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 338.3564592520396,
            "unit": "ns",
            "range": "± 4.256918563408674"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 265.53044710159304,
            "unit": "ns",
            "range": "± 2.250898652196832"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 755.0769647598266,
            "unit": "ns",
            "range": "± 13.527921254424573"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 237.3045029481252,
            "unit": "ns",
            "range": "± 2.8790094491277585"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2eee45ff4fbc68f76151fba8cef7761896869467",
          "message": "bugfix: fix issue 290",
          "timestamp": "2023-12-19T22:08:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/292/commits/2eee45ff4fbc68f76151fba8cef7761896869467"
        },
        "date": 1705490429839,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 361.1164214452108,
            "unit": "ns",
            "range": "± 1.8486867678233767"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.2812260309855,
            "unit": "ns",
            "range": "± 1.892394917500865"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 759.5301597277323,
            "unit": "ns",
            "range": "± 5.258206953942461"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.0469344774882,
            "unit": "ns",
            "range": "± 2.0952559996389866"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e314c64ed08ffe49258688c3ee3889a9c34ef062",
          "message": "bugfix: fix issue 290",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/292/commits/e314c64ed08ffe49258688c3ee3889a9c34ef062"
        },
        "date": 1705491090325,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 358.011177778244,
            "unit": "ns",
            "range": "± 1.394208890645702"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.24368555205209,
            "unit": "ns",
            "range": "± 0.8542299597821146"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 760.7716878255209,
            "unit": "ns",
            "range": "± 4.251546224308459"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.1267749150594,
            "unit": "ns",
            "range": "± 1.6800548990922297"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "7d4efb60ce209cce15a70a4a6af2a8ecf3284c61",
          "message": "feat: nunit null assertions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/293/commits/7d4efb60ce209cce15a70a4a6af2a8ecf3284c61"
        },
        "date": 1705492948133,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 387.84471158981324,
            "unit": "ns",
            "range": "± 4.55465827325409"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.0876805782318,
            "unit": "ns",
            "range": "± 1.1067438934105078"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 763.7708488873074,
            "unit": "ns",
            "range": "± 3.13516632847036"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.07086389859518,
            "unit": "ns",
            "range": "± 1.6202577758073156"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "bdcf74e6da5fd888bb93be17818d289a43bbd608",
          "message": "feat: nunit null assertions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/293/commits/bdcf74e6da5fd888bb93be17818d289a43bbd608"
        },
        "date": 1705493655024,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 387.78495370424713,
            "unit": "ns",
            "range": "± 1.410451376865929"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.44652036520154,
            "unit": "ns",
            "range": "± 0.992041495681069"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 773.0783857198862,
            "unit": "ns",
            "range": "± 1.3893320795655908"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.75806857989386,
            "unit": "ns",
            "range": "± 1.6714724792907487"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ab45ee7207416d0e9a7c7e1f9b1a04837557a445",
          "message": "feat: nunit numeric assertions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/294/commits/ab45ee7207416d0e9a7c7e1f9b1a04837557a445"
        },
        "date": 1705495645096,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.8864757674081,
            "unit": "ns",
            "range": "± 4.803884787263906"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 316.879024880273,
            "unit": "ns",
            "range": "± 0.6245686992775517"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 779.2642962591989,
            "unit": "ns",
            "range": "± 2.708842514984434"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.36283472379048,
            "unit": "ns",
            "range": "± 1.6744489924083585"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "78ea5e07966d1cfaef9ba67f895245d52277ea57",
          "message": "feat: add nunit equality assertions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/295/commits/78ea5e07966d1cfaef9ba67f895245d52277ea57"
        },
        "date": 1705506500645,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.6601959375235,
            "unit": "ns",
            "range": "± 4.484092878910128"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.5549411932627,
            "unit": "ns",
            "range": "± 0.7699889684004512"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 760.8240818659465,
            "unit": "ns",
            "range": "± 4.9759100638529"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 272.71807742118835,
            "unit": "ns",
            "range": "± 0.7735076800612793"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "eda4645c67b9de81aa2009350aee7ec83fb8b495",
          "message": "feat: add nunit types assertions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/296/commits/eda4645c67b9de81aa2009350aee7ec83fb8b495"
        },
        "date": 1705521165126,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.6764414127056,
            "unit": "ns",
            "range": "± 3.9105976941532155"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.361202606788,
            "unit": "ns",
            "range": "± 0.7647252676930985"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 780.1092261314392,
            "unit": "ns",
            "range": "± 4.471314374403833"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.35882804943964,
            "unit": "ns",
            "range": "± 0.9512756031732404"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d9170bb3ae5d591bbf28fe8d221c018869ba3a29",
          "message": "feat: add nunit contains assertions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/297/commits/d9170bb3ae5d591bbf28fe8d221c018869ba3a29"
        },
        "date": 1705906348734,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.51170901151806,
            "unit": "ns",
            "range": "± 3.5305137703922482"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.15800380706787,
            "unit": "ns",
            "range": "± 1.1507447784374476"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 780.5259405771891,
            "unit": "ns",
            "range": "± 4.11339970869796"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.6349929173787,
            "unit": "ns",
            "range": "± 2.1968795798858998"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d97590e6f209adf8e3e20b378f5751f35d9dc86e",
          "message": "feat: add nunit Assert.Conditions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/298/commits/d97590e6f209adf8e3e20b378f5751f35d9dc86e"
        },
        "date": 1705954358028,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.17096014022826,
            "unit": "ns",
            "range": "± 3.8570142899605973"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.17589111328124,
            "unit": "ns",
            "range": "± 1.8042499997585533"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.7437702325674,
            "unit": "ns",
            "range": "± 6.476505791958955"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.62685353415355,
            "unit": "ns",
            "range": "± 1.8789309869237663"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d0784cfd7236c7abe9a10024513725299e371a32",
          "message": "feat: add nunit Assert.Conditions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/298/commits/d0784cfd7236c7abe9a10024513725299e371a32"
        },
        "date": 1705954424610,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.96944801012677,
            "unit": "ns",
            "range": "± 4.730297758177905"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.3407826423645,
            "unit": "ns",
            "range": "± 1.4090260741105372"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 751.4305455344064,
            "unit": "ns",
            "range": "± 2.9381711106619894"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.84128413881575,
            "unit": "ns",
            "range": "± 1.6092011729732805"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "fdfe1916e38837c74d89a4219dccd620f0a4c2c8",
          "message": "feat: add nunit Assert.Conditions",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/298/commits/fdfe1916e38837c74d89a4219dccd620f0a4c2c8"
        },
        "date": 1706087314409,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.4012280977689,
            "unit": "ns",
            "range": "± 3.9947255012680465"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.4633421216692,
            "unit": "ns",
            "range": "± 1.7828800749046814"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 796.9022432735989,
            "unit": "ns",
            "range": "± 1.3414694749944216"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 275.14645191339343,
            "unit": "ns",
            "range": "± 0.857601250830786"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "93abee4bef267b8bc3abbcd9656d58b228e37caf",
          "message": "bugfix: fix docs for issue #301",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/302/commits/93abee4bef267b8bc3abbcd9656d58b228e37caf"
        },
        "date": 1706091222271,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.6868130793938,
            "unit": "ns",
            "range": "± 2.2199738311407375"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.97195525964102,
            "unit": "ns",
            "range": "± 0.46126947634325877"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 764.274038696289,
            "unit": "ns",
            "range": "± 4.787911837762046"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.7269193013509,
            "unit": "ns",
            "range": "± 1.9627469792488743"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "252275290157eb8ec348e954819c5136c8f2b59e",
          "message": "bugfix: fix analyzer for issue #300",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/303/commits/252275290157eb8ec348e954819c5136c8f2b59e"
        },
        "date": 1706092072145,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 364.18509417772293,
            "unit": "ns",
            "range": "± 6.608994367272664"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.16895287831625,
            "unit": "ns",
            "range": "± 1.828070202957662"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.1184577260699,
            "unit": "ns",
            "range": "± 4.5029434596172955"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.9152950922648,
            "unit": "ns",
            "range": "± 1.7576115819554525"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "47b3ff18af175d95d5a0d84cd181a2dc0d77dc32",
          "message": "bugfix: fix analyzer for issue #300 and #299",
          "timestamp": "2024-01-17T11:25:05Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/303/commits/47b3ff18af175d95d5a0d84cd181a2dc0d77dc32"
        },
        "date": 1706094239322,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 357.0311754703522,
            "unit": "ns",
            "range": "± 4.438556290785524"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 248.23882875075708,
            "unit": "ns",
            "range": "± 1.2645022810586424"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 774.2334366525922,
            "unit": "ns",
            "range": "± 1.739586559018439"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.87367691312517,
            "unit": "ns",
            "range": "± 1.546088699587617"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ced0809c5301a2b8fa8e458ca334fdf02ae132c0",
          "message": "docs: add test project for FluentAssertionsAnalyzer",
          "timestamp": "2024-01-26T05:24:40Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/304/commits/ced0809c5301a2b8fa8e458ca334fdf02ae132c0"
        },
        "date": 1706259724325,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 360.31425446730395,
            "unit": "ns",
            "range": "± 4.104260773161513"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.1777084271113,
            "unit": "ns",
            "range": "± 0.6387617361784665"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 770.0320234298706,
            "unit": "ns",
            "range": "± 1.1015823663838822"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.5232316766466,
            "unit": "ns",
            "range": "± 1.2382581003349866"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f80f6e34bc64614ca3b2f0d605d6223b39e6ab4e",
          "message": "docs: add test project for FluentAssertionsAnalyzer",
          "timestamp": "2024-02-17T19:16:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/304/commits/f80f6e34bc64614ca3b2f0d605d6223b39e6ab4e"
        },
        "date": 1708333808415,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 378.50687520844593,
            "unit": "ns",
            "range": "± 1.9214302120394948"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.86367321014404,
            "unit": "ns",
            "range": "± 0.693230262110815"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 762.4194423130581,
            "unit": "ns",
            "range": "± 0.8499308146293668"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.8479189139146,
            "unit": "ns",
            "range": "± 0.8994111745783651"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "015a3ae35b6032e60f60ef945a17f815b8ba0264",
          "message": "docs: add test project for FluentAssertionsAnalyzer",
          "timestamp": "2024-02-17T19:16:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/304/commits/015a3ae35b6032e60f60ef945a17f815b8ba0264"
        },
        "date": 1708333833951,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 370.7604605810983,
            "unit": "ns",
            "range": "± 2.8988602308201585"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.94486316045123,
            "unit": "ns",
            "range": "± 0.7316537938764386"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.5110952854156,
            "unit": "ns",
            "range": "± 1.422402090552537"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.86627281506856,
            "unit": "ns",
            "range": "± 2.4396919951044014"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2de3448028c7b3011711f20384ec8702d201276b",
          "message": "docs: add test project for FluentAssertionsAnalyzer",
          "timestamp": "2024-02-17T19:16:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/304/commits/2de3448028c7b3011711f20384ec8702d201276b"
        },
        "date": 1708333889795,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 397.9119813992427,
            "unit": "ns",
            "range": "± 3.9018884620895324"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.3349380493164,
            "unit": "ns",
            "range": "± 1.4496577914042486"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 799.2857370694478,
            "unit": "ns",
            "range": "± 4.74289862437487"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.98809100786843,
            "unit": "ns",
            "range": "± 2.2905628222210854"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "c3868a5527f3f626c114082076023b69f21e59b3",
          "message": "docs: add test project for FluentAssertionsAnalyzer",
          "timestamp": "2024-02-17T19:16:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/304/commits/c3868a5527f3f626c114082076023b69f21e59b3"
        },
        "date": 1708335283984,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 364.6223726613181,
            "unit": "ns",
            "range": "± 4.403266727749299"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.4121915743901,
            "unit": "ns",
            "range": "± 0.9118594484212796"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 772.6651909901545,
            "unit": "ns",
            "range": "± 0.6801485612432471"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.41172250111896,
            "unit": "ns",
            "range": "± 0.9277099202903131"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "8f02edfa095ff8a2f418216e988398bc1a47d169",
          "message": "docs: add test project for FluentAssertionsAnalyzer",
          "timestamp": "2024-02-17T19:16:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/304/commits/8f02edfa095ff8a2f418216e988398bc1a47d169"
        },
        "date": 1708335895796,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.9464768996605,
            "unit": "ns",
            "range": "± 3.2083152666799792"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.07728396143233,
            "unit": "ns",
            "range": "± 3.0855380649580497"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.6302598953247,
            "unit": "ns",
            "range": "± 4.430571827457805"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.6465102036794,
            "unit": "ns",
            "range": "± 2.0599275791869736"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "29567e669068fbe2f332e6465548d70a7b2a312b",
          "message": "docs: generate documentation",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/307/commits/29567e669068fbe2f332e6465548d70a7b2a312b"
        },
        "date": 1708889252609,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 382.0549417459048,
            "unit": "ns",
            "range": "± 2.959479745801209"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.87867199457608,
            "unit": "ns",
            "range": "± 0.6149087105315427"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 777.2115523020426,
            "unit": "ns",
            "range": "± 5.036314520132995"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.206081755956,
            "unit": "ns",
            "range": "± 2.258940015051993"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "8abccaf3c7e1e273436e9f4eaebb220b1fca4a9c",
          "message": "chore: Cleanup solution structure",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/308/commits/8abccaf3c7e1e273436e9f4eaebb220b1fca4a9c"
        },
        "date": 1708960061057,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 374.2720189571381,
            "unit": "ns",
            "range": "± 2.6386567720034644"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 252.14041180610656,
            "unit": "ns",
            "range": "± 1.2308075615042509"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 771.1624913215637,
            "unit": "ns",
            "range": "± 0.9723405169427657"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 271.61909257570903,
            "unit": "ns",
            "range": "± 2.024524726725974"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0fb61f65d8d2ba565eafd0ebad4b456a4d7ad472",
          "message": "docs: generate documentation",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/307/commits/0fb61f65d8d2ba565eafd0ebad4b456a4d7ad472"
        },
        "date": 1708961319302,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.1740360443409,
            "unit": "ns",
            "range": "± 2.2265249889296084"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.1034522737776,
            "unit": "ns",
            "range": "± 0.5012030978945906"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 801.332454749516,
            "unit": "ns",
            "range": "± 4.413406618878941"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.66475197247095,
            "unit": "ns",
            "range": "± 0.6130516883193136"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0900b655eccf9aeb88acfc22a4da7bb6a992c165",
          "message": "docs: generate documentation",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/307/commits/0900b655eccf9aeb88acfc22a4da7bb6a992c165"
        },
        "date": 1709057802043,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 363.9903039591653,
            "unit": "ns",
            "range": "± 2.4374128759726643"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.13665494918826,
            "unit": "ns",
            "range": "± 2.0524284482090223"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 798.4385252634685,
            "unit": "ns",
            "range": "± 6.91157474549382"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.66293363571168,
            "unit": "ns",
            "range": "± 1.7035901996237715"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "60c53c9c486a96ea0d74d0c5b4e09fd5b9b26290",
          "message": "bugfix: limit CollectionShouldHaveCount_LengthShouldBe to one dimension arrays only ",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/310/commits/60c53c9c486a96ea0d74d0c5b4e09fd5b9b26290"
        },
        "date": 1709235874315,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 378.51552285466875,
            "unit": "ns",
            "range": "± 2.5247529746213604"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.6686015764872,
            "unit": "ns",
            "range": "± 2.0893535781598396"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 779.9760247548421,
            "unit": "ns",
            "range": "± 3.953780120562014"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.21839582920074,
            "unit": "ns",
            "range": "± 0.6234907546930173"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a0dba8f58a8fee7d5ff8ffa90604135cf9ef81f2",
          "message": "docs: generate documentation",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/307/commits/a0dba8f58a8fee7d5ff8ffa90604135cf9ef81f2"
        },
        "date": 1709236433064,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 377.25540719713484,
            "unit": "ns",
            "range": "± 4.420140744172239"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.8861339886983,
            "unit": "ns",
            "range": "± 2.008988115593172"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 778.4529573440552,
            "unit": "ns",
            "range": "± 4.198095904136985"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.6543745358785,
            "unit": "ns",
            "range": "± 0.7700243294481405"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f129a9f31bb4963b65d7d39aeb93c37cc3d4f6f9",
          "message": "Bugfix/309 more than one dimension array",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/311/commits/f129a9f31bb4963b65d7d39aeb93c37cc3d4f6f9"
        },
        "date": 1709236561357,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 375.8128743355091,
            "unit": "ns",
            "range": "± 2.381638652198415"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.7328599966489,
            "unit": "ns",
            "range": "± 0.8237557995973771"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 774.0913852964129,
            "unit": "ns",
            "range": "± 1.4095986448767959"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.03344690004985,
            "unit": "ns",
            "range": "± 2.44544034809904"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "1526ba5a8dd78b261410f054235213de84315031",
          "message": "docs: generate documentation",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/307/commits/1526ba5a8dd78b261410f054235213de84315031"
        },
        "date": 1709237504406,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 404.5386139324733,
            "unit": "ns",
            "range": "± 4.737494360598523"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.6356997807821,
            "unit": "ns",
            "range": "± 0.9396254917496036"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 800.7076037724813,
            "unit": "ns",
            "range": "± 6.775134678890846"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.50515314248892,
            "unit": "ns",
            "range": "± 1.2629864518151543"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "c4dfeda42708066f687b0f3d801937c10fed7227",
          "message": "docs: generate documentation",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/307/commits/c4dfeda42708066f687b0f3d801937c10fed7227"
        },
        "date": 1709533569479,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.73831864992775,
            "unit": "ns",
            "range": "± 5.867471191676723"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.95048144658406,
            "unit": "ns",
            "range": "± 2.1644364238212055"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 764.4815447671073,
            "unit": "ns",
            "range": "± 1.9552390543218503"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.7785007613046,
            "unit": "ns",
            "range": "± 0.6329375626474829"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "8a7006d46e98a6bb04e702bb29e8d1fe6b9c88df",
          "message": "docs: generate documentation",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/307/commits/8a7006d46e98a6bb04e702bb29e8d1fe6b9c88df"
        },
        "date": 1709533777680,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 380.63562637216904,
            "unit": "ns",
            "range": "± 7.322231788708912"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 249.0222752571106,
            "unit": "ns",
            "range": "± 1.4438631129533845"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 758.2082975827731,
            "unit": "ns",
            "range": "± 1.4547410511470487"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.5888778062967,
            "unit": "ns",
            "range": "± 0.7897011512315822"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "026649bfe61e7bb53f60f2ff90a36bf2350479a3",
          "message": "docs: generator - enforce generated docs to by in-sync with docs tests",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/312/commits/026649bfe61e7bb53f60f2ff90a36bf2350479a3"
        },
        "date": 1709542281384,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 411.6958329677582,
            "unit": "ns",
            "range": "± 4.82458494221214"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.04186466534935,
            "unit": "ns",
            "range": "± 1.6064412726625792"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 787.462151663644,
            "unit": "ns",
            "range": "± 3.985212795666311"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 249.08567993981498,
            "unit": "ns",
            "range": "± 0.6297669604861603"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "c58181fe51e83032e19e928a0da6d5147afb5829",
          "message": "docs: generator - enforce generated docs to by in-sync with docs tests",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/312/commits/c58181fe51e83032e19e928a0da6d5147afb5829"
        },
        "date": 1709542775842,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.68932342529297,
            "unit": "ns",
            "range": "± 2.5973668306910374"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.7586009979248,
            "unit": "ns",
            "range": "± 1.1216727513263491"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 771.3811590330941,
            "unit": "ns",
            "range": "± 3.534175204897438"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 270.6506968339284,
            "unit": "ns",
            "range": "± 0.5449086479500551"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "cb97b9d887185ca3d275696168104c2f6deaabd1",
          "message": "docs: generator - enforce generated docs to by in-sync with docs tests",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/312/commits/cb97b9d887185ca3d275696168104c2f6deaabd1"
        },
        "date": 1709543175010,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.7501461689289,
            "unit": "ns",
            "range": "± 4.0959035598216875"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.8543870051702,
            "unit": "ns",
            "range": "± 0.40417955079241924"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 794.5544191996256,
            "unit": "ns",
            "range": "± 4.676660941217664"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.4906256198883,
            "unit": "ns",
            "range": "± 1.3801521580550145"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2281ce6dcc2610ef4474a7778564b526e8500a3b",
          "message": "docs: generator - enforce generated docs to by in-sync with docs tests",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/312/commits/2281ce6dcc2610ef4474a7778564b526e8500a3b"
        },
        "date": 1709549041954,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 392.7967689377921,
            "unit": "ns",
            "range": "± 2.42234237605911"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.7809240659078,
            "unit": "ns",
            "range": "± 0.8358726782966738"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.2794106165568,
            "unit": "ns",
            "range": "± 4.0375438425729815"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.71720831210797,
            "unit": "ns",
            "range": "± 0.5026698014331675"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "acb026801bf817cc80892c3e3c4a2b5016ba21e1",
          "message": "docs: generator - enforce generated docs to by in-sync with docs tests",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/312/commits/acb026801bf817cc80892c3e3c4a2b5016ba21e1"
        },
        "date": 1709549239813,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.47792700131737,
            "unit": "ns",
            "range": "± 2.7951987748582576"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.37571103756244,
            "unit": "ns",
            "range": "± 0.9014852581023551"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.3798073359898,
            "unit": "ns",
            "range": "± 5.7401208048482095"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.6654824843773,
            "unit": "ns",
            "range": "± 0.9319810242214928"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b3775b3e44c8045c2158575e6581324963db342b",
          "message": "docs: add TOC",
          "timestamp": "2024-02-25T02:25:19Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/313/commits/b3775b3e44c8045c2158575e6581324963db342b"
        },
        "date": 1709551412409,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 354.16370432193463,
            "unit": "ns",
            "range": "± 3.1011782554687684"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.89590686162313,
            "unit": "ns",
            "range": "± 2.757499797208947"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 799.7392292703901,
            "unit": "ns",
            "range": "± 5.0833481941653424"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 248.6747969309489,
            "unit": "ns",
            "range": "± 3.3704783236606537"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ea4d3cbb062cc6cbdcf80655906576a7c0b9c7ef",
          "message": "feat: support List<>.Count.Should scenario",
          "timestamp": "2024-03-04T13:06:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/314/commits/ea4d3cbb062cc6cbdcf80655906576a7c0b9c7ef"
        },
        "date": 1709832812409,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 372.6816722665514,
            "unit": "ns",
            "range": "± 2.3810920540177176"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.69943574496676,
            "unit": "ns",
            "range": "± 1.3137452520573705"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 763.0736998778123,
            "unit": "ns",
            "range": "± 1.3330463999079234"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.9197649161021,
            "unit": "ns",
            "range": "± 0.501242916588542"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f7d4924d7cb9eda55ad307309101760ded0e211c",
          "message": "feat: support List<>.Count.Should scenario",
          "timestamp": "2024-03-04T13:06:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/314/commits/f7d4924d7cb9eda55ad307309101760ded0e211c"
        },
        "date": 1709833681446,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 360.8571077187856,
            "unit": "ns",
            "range": "± 1.4680702568652026"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 264.81299427577426,
            "unit": "ns",
            "range": "± 0.8266926963776189"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 771.3705722173055,
            "unit": "ns",
            "range": "± 2.824245565172848"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.984715291432,
            "unit": "ns",
            "range": "± 1.574685384405196"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "9d6c5c0a9ed4402cf3e13f2748c848f907151a67",
          "message": "feat: support List<>.Count.Should scenario",
          "timestamp": "2024-03-04T13:06:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/314/commits/9d6c5c0a9ed4402cf3e13f2748c848f907151a67"
        },
        "date": 1709833927664,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.365177154541,
            "unit": "ns",
            "range": "± 2.192628957385475"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.21181619962056,
            "unit": "ns",
            "range": "± 1.4720302798469986"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 766.1398493693425,
            "unit": "ns",
            "range": "± 1.0904674125586336"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.825036350886,
            "unit": "ns",
            "range": "± 1.9444218150839792"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2a6c4f217ba79a75bbba291b78fe523fc1bbb430",
          "message": "feat: support List<>.Count.Should scenario",
          "timestamp": "2024-03-04T13:06:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/314/commits/2a6c4f217ba79a75bbba291b78fe523fc1bbb430"
        },
        "date": 1709833970485,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 377.68544394629345,
            "unit": "ns",
            "range": "± 2.3689135541783126"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.76049963633218,
            "unit": "ns",
            "range": "± 2.0765880907325966"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 775.4613246917725,
            "unit": "ns",
            "range": "± 1.8516425013268007"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.2376867703029,
            "unit": "ns",
            "range": "± 0.6565228037595612"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "97f1a8067f90ac6c6a7c29fc91a7f2c69125fa7c",
          "message": "chore: create script files for CI tasks for local usage",
          "timestamp": "2024-03-04T13:06:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/315/commits/97f1a8067f90ac6c6a7c29fc91a7f2c69125fa7c"
        },
        "date": 1709835793929,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.0974428653717,
            "unit": "ns",
            "range": "± 1.5727403910521325"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.6086523135503,
            "unit": "ns",
            "range": "± 0.4346642062186538"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 772.7406499726432,
            "unit": "ns",
            "range": "± 1.4405120997900078"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.32783273550183,
            "unit": "ns",
            "range": "± 1.1112398159680528"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0b374b23ab8fb22ff5ea495ba6008807d2362660",
          "message": "docs: add docs verifier",
          "timestamp": "2024-03-04T13:06:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/316/commits/0b374b23ab8fb22ff5ea495ba6008807d2362660"
        },
        "date": 1709886950681,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 362.64436145623523,
            "unit": "ns",
            "range": "± 2.3146051756346426"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.88910589899336,
            "unit": "ns",
            "range": "± 0.7464756513077017"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 770.4431551615397,
            "unit": "ns",
            "range": "± 3.576692312357203"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.01665588787623,
            "unit": "ns",
            "range": "± 1.3214267032557063"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "30cd52fb2a9c1f4191205475fdff823057f10473",
          "message": "docs: add docs verifier",
          "timestamp": "2024-03-04T13:06:14Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/316/commits/30cd52fb2a9c1f4191205475fdff823057f10473"
        },
        "date": 1709887685890,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.6470273733139,
            "unit": "ns",
            "range": "± 3.024591022164104"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.59509437424796,
            "unit": "ns",
            "range": "± 0.7164501100000407"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 775.5284199078877,
            "unit": "ns",
            "range": "± 5.487731218961942"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.10222361882526,
            "unit": "ns",
            "range": "± 1.7077950756660447"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "764d8b2d6113c19583d4296f2135182ead423385",
          "message": "docs: add errors for old and new assertions",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/317/commits/764d8b2d6113c19583d4296f2135182ead423385"
        },
        "date": 1713035281170,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.2579458310054,
            "unit": "ns",
            "range": "± 2.137034678436515"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.69582522710164,
            "unit": "ns",
            "range": "± 2.2759233769104967"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 756.9357299804688,
            "unit": "ns",
            "range": "± 0.8170250704350336"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.0200351201571,
            "unit": "ns",
            "range": "± 1.2270419548928737"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ebe6b30a9df3ec5832c03616236f93fe04e317d8",
          "message": "docs: add errors for old and new assertions",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/317/commits/ebe6b30a9df3ec5832c03616236f93fe04e317d8"
        },
        "date": 1713035560083,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 377.9485118048532,
            "unit": "ns",
            "range": "± 3.9790473870194867"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.18867543765478,
            "unit": "ns",
            "range": "± 1.515011992014904"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 775.1317044666836,
            "unit": "ns",
            "range": "± 4.031233944198692"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.08154762585957,
            "unit": "ns",
            "range": "± 1.0086681843903795"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e948f5914ba2739bcf804fe67117f5dee489bf9a",
          "message": "docs: add errors for old and new assertions",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/317/commits/e948f5914ba2739bcf804fe67117f5dee489bf9a"
        },
        "date": 1713038512724,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.1428831020991,
            "unit": "ns",
            "range": "± 1.716255611375292"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.3988185112293,
            "unit": "ns",
            "range": "± 1.5668389153925817"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 762.018369547526,
            "unit": "ns",
            "range": "± 3.885543996738047"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.90303771836415,
            "unit": "ns",
            "range": "± 1.0980724873373688"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a7b8b96a523c214ca5f4c468b0726db49c39888b",
          "message": "docs: add errors for old and new assertions",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/317/commits/a7b8b96a523c214ca5f4c468b0726db49c39888b"
        },
        "date": 1713038713669,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 352.82053875923157,
            "unit": "ns",
            "range": "± 4.088886837371926"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.88340929349263,
            "unit": "ns",
            "range": "± 0.5234778683971011"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 778.6197945049831,
            "unit": "ns",
            "range": "± 4.294047656054999"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.3831795624324,
            "unit": "ns",
            "range": "± 0.7865593602221178"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "766d1a4ea9108523d71700c23832ee7be89f18bf",
          "message": "docs: add errors for old and new assertions (p2)",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/318/commits/766d1a4ea9108523d71700c23832ee7be89f18bf"
        },
        "date": 1713039178290,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 365.73747989109586,
            "unit": "ns",
            "range": "± 4.042211471908621"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.8600770632426,
            "unit": "ns",
            "range": "± 2.315587386412741"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 777.8413682301839,
            "unit": "ns",
            "range": "± 4.732445681175326"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 250.7045461177826,
            "unit": "ns",
            "range": "± 0.7657420868637209"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "20767d05f1c430fa25c6402d8f0ad90b64212148",
          "message": "docs: add dictionary tests",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/319/commits/20767d05f1c430fa25c6402d8f0ad90b64212148"
        },
        "date": 1713105193088,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 364.77261124338423,
            "unit": "ns",
            "range": "± 2.503189868064308"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.49317701046283,
            "unit": "ns",
            "range": "± 0.5489358394644028"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 786.4299898147583,
            "unit": "ns",
            "range": "± 6.5980131528757875"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.6694564478738,
            "unit": "ns",
            "range": "± 1.358598145749367"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "efb7a8a1ac6d1f34e2c50325f27c3c1fc7691548",
          "message": "docs: exception tests docs",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/320/commits/efb7a8a1ac6d1f34e2c50325f27c3c1fc7691548"
        },
        "date": 1713158029389,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 395.8928047588893,
            "unit": "ns",
            "range": "± 3.9036807422173534"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.62067289352416,
            "unit": "ns",
            "range": "± 1.775283372767155"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 766.4858542283376,
            "unit": "ns",
            "range": "± 0.8176703477743962"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.13056459793677,
            "unit": "ns",
            "range": "± 1.0030009962859663"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a3bd9d73fd4660c4c64838cd865e8a44237f934b",
          "message": "chore: add generated comment to docs",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/321/commits/a3bd9d73fd4660c4c64838cd865e8a44237f934b"
        },
        "date": 1713160591325,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 361.2815605958303,
            "unit": "ns",
            "range": "± 3.91457329431473"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.96666332880653,
            "unit": "ns",
            "range": "± 0.5783349677619167"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 766.4509666987827,
            "unit": "ns",
            "range": "± 2.1008217615645006"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.9793990770976,
            "unit": "ns",
            "range": "± 1.9714918159455772"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "53bb0220c4919c833a39c6ee7e4c0b7e3f90b336",
          "message": "docs: better link names",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/322/commits/53bb0220c4919c833a39c6ee7e4c0b7e3f90b336"
        },
        "date": 1713194411876,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 358.8088682798239,
            "unit": "ns",
            "range": "± 1.539401474476325"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.79377600124906,
            "unit": "ns",
            "range": "± 0.5567100170718682"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 793.1787060419719,
            "unit": "ns",
            "range": "± 4.371142987684898"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.3664361000061,
            "unit": "ns",
            "range": "± 2.462915359174024"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "fabec722f9d4f1b919be91f8a399ef6f589fbd7b",
          "message": "docs: add mstest docs",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/323/commits/fabec722f9d4f1b919be91f8a399ef6f589fbd7b"
        },
        "date": 1713244211748,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 378.3039781888326,
            "unit": "ns",
            "range": "± 4.77197577857202"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.64446318944294,
            "unit": "ns",
            "range": "± 1.9886680727020254"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 805.889064025879,
            "unit": "ns",
            "range": "± 2.7940950228349286"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.9577917685875,
            "unit": "ns",
            "range": "± 1.2582508046738454"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ac9c2c973dedaf4b776c8827f4771295673c28c9",
          "message": "docs: add mstest docs",
          "timestamp": "2024-04-11T16:16:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/323/commits/ac9c2c973dedaf4b776c8827f4771295673c28c9"
        },
        "date": 1713244666774,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.5985290663583,
            "unit": "ns",
            "range": "± 5.847932511456433"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 252.98163998126984,
            "unit": "ns",
            "range": "± 0.567414593536223"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 799.9137940088908,
            "unit": "ns",
            "range": "± 6.674811668852844"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 270.3981976509094,
            "unit": "ns",
            "range": "± 1.035136140303885"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "726023484697b5b70b16aa729cf442a2ad471b3b",
          "message": "docs: add mstest docs",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/323/commits/726023484697b5b70b16aa729cf442a2ad471b3b"
        },
        "date": 1713268839179,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 383.650981426239,
            "unit": "ns",
            "range": "± 3.5571881695523486"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.38849207560222,
            "unit": "ns",
            "range": "± 1.9248407062874549"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 759.7804038365682,
            "unit": "ns",
            "range": "± 6.571094937010197"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.7431677409581,
            "unit": "ns",
            "range": "± 1.2099315645754032"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2bde7366bde51b92b80876d9b7a2a0d7f4024441",
          "message": "docs: add mstest docs",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/323/commits/2bde7366bde51b92b80876d9b7a2a0d7f4024441"
        },
        "date": 1713269445235,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 375.83579768453325,
            "unit": "ns",
            "range": "± 5.378292065613082"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.89159005482992,
            "unit": "ns",
            "range": "± 2.2444941204945876"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 777.2418487548828,
            "unit": "ns",
            "range": "± 4.953372462455461"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 249.69587542460516,
            "unit": "ns",
            "range": "± 0.6825468316715355"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "622c55f6a94f1ed31f8e046dc32f2f239e7d1bed",
          "message": "docs: add mstest docs",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/323/commits/622c55f6a94f1ed31f8e046dc32f2f239e7d1bed"
        },
        "date": 1713269841449,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.2854266166687,
            "unit": "ns",
            "range": "± 3.7815612927179547"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.35309343338014,
            "unit": "ns",
            "range": "± 1.6622028984603237"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 767.9376483281453,
            "unit": "ns",
            "range": "± 4.593733160838896"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.8648954119001,
            "unit": "ns",
            "range": "± 1.89614984921889"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "5232445fdf8fdf9a7c585fb43bc2793a2e5aab9a",
          "message": "chore: generator cleanups",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/324/commits/5232445fdf8fdf9a7c585fb43bc2793a2e5aab9a"
        },
        "date": 1713270539377,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 364.03618918146407,
            "unit": "ns",
            "range": "± 1.9916580392789835"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.5583426768963,
            "unit": "ns",
            "range": "± 0.9992760857636331"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 772.4146928787231,
            "unit": "ns",
            "range": "± 2.9133225019247724"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.2042223044804,
            "unit": "ns",
            "range": "± 0.8194203160613861"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4fafffca943fa083c072c2daadf5f525336586e5",
          "message": "docs: mstest support for IsNull, IsNotNull, IsInstanceOfType, IsNotInstanceOfType",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/325/commits/4fafffca943fa083c072c2daadf5f525336586e5"
        },
        "date": 1713356079845,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 380.91940313975016,
            "unit": "ns",
            "range": "± 6.473856850842774"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 264.82778517405194,
            "unit": "ns",
            "range": "± 1.8676242217938064"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 777.960627760206,
            "unit": "ns",
            "range": "± 3.37345832148628"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.95859725134716,
            "unit": "ns",
            "range": "± 1.876272719375591"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "5c03efdf4fe15dae664931dc5b6f38b436c28fab",
          "message": "docs: mstest support for IsNull, IsNotNull, IsInstanceOfType, IsNotInstanceOfType",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/325/commits/5c03efdf4fe15dae664931dc5b6f38b436c28fab"
        },
        "date": 1713356442440,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.12428054442773,
            "unit": "ns",
            "range": "± 1.245973572336511"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.81320548057556,
            "unit": "ns",
            "range": "± 0.5462630868106964"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 782.1814365069072,
            "unit": "ns",
            "range": "± 3.843506720150279"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.7686905494103,
            "unit": "ns",
            "range": "± 0.6450411347825189"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b97d7f2864e022ea353014963642bf67934cb00c",
          "message": "docs: mstest support for AreEqual, AreNotEqual",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/326/commits/b97d7f2864e022ea353014963642bf67934cb00c"
        },
        "date": 1713427542917,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.891756772995,
            "unit": "ns",
            "range": "± 3.0963250274722047"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.6915333112081,
            "unit": "ns",
            "range": "± 1.9300893336548848"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 770.6322536468506,
            "unit": "ns",
            "range": "± 4.789263805965139"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 263.2924753938402,
            "unit": "ns",
            "range": "± 1.2174583516575164"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "9e4b3961b292b09af13d65bd26658aadb3d3ce1e",
          "message": "docs: mstest support for AreEqual, AreNotEqual",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/326/commits/9e4b3961b292b09af13d65bd26658aadb3d3ce1e"
        },
        "date": 1713428109629,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.2043784300486,
            "unit": "ns",
            "range": "± 4.792809642949441"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 265.16224455833435,
            "unit": "ns",
            "range": "± 0.8750662533920498"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.26942553887,
            "unit": "ns",
            "range": "± 2.315039429456285"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.31585981051126,
            "unit": "ns",
            "range": "± 1.7812337920631274"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e0c4f422f2802d931bcbb187d51e9e534739a3d5",
          "message": "docs: mstest support for AreEqual, AreNotEqual",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/326/commits/e0c4f422f2802d931bcbb187d51e9e534739a3d5"
        },
        "date": 1713453793386,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 377.27826340381915,
            "unit": "ns",
            "range": "± 4.426342904172593"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 271.43669370015465,
            "unit": "ns",
            "range": "± 2.311075536369532"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 774.6730561256409,
            "unit": "ns",
            "range": "± 4.124926385596759"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.8701895933885,
            "unit": "ns",
            "range": "± 1.0621242503378598"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b767dd66bafed3d7f7f7c1c2705d3bd02dcebb65",
          "message": "bugfix: adding-using-stops-additional-refactorings",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/327/commits/b767dd66bafed3d7f7f7c1c2705d3bd02dcebb65"
        },
        "date": 1713454533451,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.86839371461133,
            "unit": "ns",
            "range": "± 4.313850782324005"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.92049639565604,
            "unit": "ns",
            "range": "± 1.1062802558605527"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 764.7254316466195,
            "unit": "ns",
            "range": "± 4.53765107327098"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.4464447816213,
            "unit": "ns",
            "range": "± 1.7669289157433403"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "1b3cdd4bd5ad7c8aadfd2c58eef7f1c443f3ae3f",
          "message": "docs: mstest support for AreSame, AreNotSame",
          "timestamp": "2024-04-16T10:02:24Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/328/commits/1b3cdd4bd5ad7c8aadfd2c58eef7f1c443f3ae3f"
        },
        "date": 1713791622830,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 364.1244090965816,
            "unit": "ns",
            "range": "± 4.883436611739316"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.1649221640367,
            "unit": "ns",
            "range": "± 0.9185168068404806"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 801.8316497802734,
            "unit": "ns",
            "range": "± 4.680735043909604"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.6576362337385,
            "unit": "ns",
            "range": "± 0.9130840763436612"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "3b5ed04f79f05a48679445f311bba7d14ea1ec6c",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/3b5ed04f79f05a48679445f311bba7d14ea1ec6c"
        },
        "date": 1713973383879,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.7951811041151,
            "unit": "ns",
            "range": "± 6.302946385496252"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.4174859183175,
            "unit": "ns",
            "range": "± 0.9974285412696073"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.2207430521647,
            "unit": "ns",
            "range": "± 5.2743856439843695"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.11517786979675,
            "unit": "ns",
            "range": "± 1.0596516869295072"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2e0640fc55f7ef1023e0c1ef3bc3ab7302bd63bd",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/2e0640fc55f7ef1023e0c1ef3bc3ab7302bd63bd"
        },
        "date": 1714026115125,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 380.31933721899986,
            "unit": "ns",
            "range": "± 7.15606085677032"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.468049287796,
            "unit": "ns",
            "range": "± 1.381069014356969"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 822.6919888087681,
            "unit": "ns",
            "range": "± 3.7333574772618174"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.3205993016561,
            "unit": "ns",
            "range": "± 1.0556380494358208"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4c82975c8af0e14988e8da262439aad20cca9fba",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/4c82975c8af0e14988e8da262439aad20cca9fba"
        },
        "date": 1714028185533,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 374.1099443435669,
            "unit": "ns",
            "range": "± 2.808159824419934"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.6492931683858,
            "unit": "ns",
            "range": "± 2.01305102443001"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.6574171066284,
            "unit": "ns",
            "range": "± 5.178635551276195"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.1584698970501,
            "unit": "ns",
            "range": "± 0.5491927451952037"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "205573fb94d376170c51cf74879f8f900d0ff89b",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/205573fb94d376170c51cf74879f8f900d0ff89b"
        },
        "date": 1714028931381,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.3320554494858,
            "unit": "ns",
            "range": "± 2.290017804961551"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.8210926691691,
            "unit": "ns",
            "range": "± 1.8342678973930193"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 775.9975414276123,
            "unit": "ns",
            "range": "± 3.9679752056991275"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 248.99042661373431,
            "unit": "ns",
            "range": "± 1.1224716333032267"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f4866b6194010442bf7f9b271d28e3a0c278d214",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/f4866b6194010442bf7f9b271d28e3a0c278d214"
        },
        "date": 1714029164970,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.7072657426198,
            "unit": "ns",
            "range": "± 6.9837102295612405"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.7824015276773,
            "unit": "ns",
            "range": "± 0.9666771653891862"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 779.0604748090108,
            "unit": "ns",
            "range": "± 5.593889049196714"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.5864050204937,
            "unit": "ns",
            "range": "± 0.8670418127837055"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "08a1a0c25ed703c032d5396dfcc0109e36278f5a",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/08a1a0c25ed703c032d5396dfcc0109e36278f5a"
        },
        "date": 1714029334001,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 362.8059885104497,
            "unit": "ns",
            "range": "± 1.5531289039489324"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.1596833229065,
            "unit": "ns",
            "range": "± 2.084599255844637"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 774.3017832438151,
            "unit": "ns",
            "range": "± 6.25351314608036"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.52313769658406,
            "unit": "ns",
            "range": "± 1.9765944647744396"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b6a38345eb11ae83e6e4393de542afbc4e7cb40c",
          "message": "feat: add mstest collection docs",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/330/commits/b6a38345eb11ae83e6e4393de542afbc4e7cb40c"
        },
        "date": 1715351315921,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.17168299968426,
            "unit": "ns",
            "range": "± 2.1183472049842074"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.78302250589644,
            "unit": "ns",
            "range": "± 3.1177415392498267"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 763.0981665452322,
            "unit": "ns",
            "range": "± 1.0467010271556938"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.5124083042145,
            "unit": "ns",
            "range": "± 1.124722196997478"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "39f2fab9e2e7f6c2d87b30ee68a3234573f92775",
          "message": "feat: add mstest collection docs",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/330/commits/39f2fab9e2e7f6c2d87b30ee68a3234573f92775"
        },
        "date": 1715575663876,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 355.8690410852432,
            "unit": "ns",
            "range": "± 3.0975855970150064"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.53271927833558,
            "unit": "ns",
            "range": "± 2.7123059010364723"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 726.7123649303729,
            "unit": "ns",
            "range": "± 2.750101179715667"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 240.60254062016804,
            "unit": "ns",
            "range": "± 2.1365749141119195"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b6a38345eb11ae83e6e4393de542afbc4e7cb40c",
          "message": "feat: add mstest collection docs",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/330/commits/b6a38345eb11ae83e6e4393de542afbc4e7cb40c"
        },
        "date": 1715576707385,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 379.7645430905478,
            "unit": "ns",
            "range": "± 2.0399834933176573"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 281.51362821034024,
            "unit": "ns",
            "range": "± 2.0768227324493904"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 808.5134053230286,
            "unit": "ns",
            "range": "± 4.859088869451949"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.6727460225423,
            "unit": "ns",
            "range": "± 1.893397730435525"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4b541b0ab4b40672cc93bd72ea7cd0d79e9f52e9",
          "message": "feat: add mstest collection docs",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/330/commits/4b541b0ab4b40672cc93bd72ea7cd0d79e9f52e9"
        },
        "date": 1715578777524,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 372.588177839915,
            "unit": "ns",
            "range": "± 1.9286166676953558"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.35795469284056,
            "unit": "ns",
            "range": "± 2.678052202159911"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 786.3426337242126,
            "unit": "ns",
            "range": "± 4.40350304890022"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.33814832369484,
            "unit": "ns",
            "range": "± 2.173357666654442"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b6a38345eb11ae83e6e4393de542afbc4e7cb40c",
          "message": "feat: add mstest collection docs",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/330/commits/b6a38345eb11ae83e6e4393de542afbc4e7cb40c"
        },
        "date": 1715579160602,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 360.2187804579735,
            "unit": "ns",
            "range": "± 6.857069243628282"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.55006504058838,
            "unit": "ns",
            "range": "± 1.04155905260129"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 773.8509502410889,
            "unit": "ns",
            "range": "± 7.1127203756111355"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.5772719016442,
            "unit": "ns",
            "range": "± 1.0829757583695028"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a350690f51ff969dce1bf908e43c5c548c3fa712",
          "message": "feat: add mstest collection docs",
          "timestamp": "2024-04-22T13:34:55Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/330/commits/a350690f51ff969dce1bf908e43c5c548c3fa712"
        },
        "date": 1715579586230,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.4399582147598,
            "unit": "ns",
            "range": "± 0.5934600294334269"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.93296225865683,
            "unit": "ns",
            "range": "± 0.7645240410568562"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 762.8967537879944,
            "unit": "ns",
            "range": "± 0.8937813878106308"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.66632083484103,
            "unit": "ns",
            "range": "± 2.2758198726565344"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "01bcebf85a56c89d06b96239b55b7f0dd364ba57",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-05-13T05:57:44Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/01bcebf85a56c89d06b96239b55b7f0dd364ba57"
        },
        "date": 1715580142765,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.9229148546855,
            "unit": "ns",
            "range": "± 5.335547607775262"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.7730630636215,
            "unit": "ns",
            "range": "± 0.42522119811384856"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 783.3367258480617,
            "unit": "ns",
            "range": "± 4.312272363125571"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.46633268992105,
            "unit": "ns",
            "range": "± 2.302091996424705"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2b12867e444987caf809c50c3436579ceda685c9",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-05-13T05:57:44Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/2b12867e444987caf809c50c3436579ceda685c9"
        },
        "date": 1715580179005,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 399.07817132132396,
            "unit": "ns",
            "range": "± 5.411217962791571"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.4087797678434,
            "unit": "ns",
            "range": "± 1.3392767838063309"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 768.4679322242737,
            "unit": "ns",
            "range": "± 2.46778711316331"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 269.77320539156597,
            "unit": "ns",
            "range": "± 1.8913935271107232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2f751704688f06f82597f63f1508c6b80052d741",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-05-13T05:57:44Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/2f751704688f06f82597f63f1508c6b80052d741"
        },
        "date": 1715580304425,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.52174802621204,
            "unit": "ns",
            "range": "± 2.725229137514668"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.5764089993068,
            "unit": "ns",
            "range": "± 1.2514059671573412"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 792.3550016696637,
            "unit": "ns",
            "range": "± 3.9140926932855677"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 276.62863003412883,
            "unit": "ns",
            "range": "± 2.799281709956925"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "15539b3a35da193fa4d1a144f872b8c8c9005ba8",
          "message": "docs: mstest support for ThrowsException/Async",
          "timestamp": "2024-05-13T05:57:44Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/329/commits/15539b3a35da193fa4d1a144f872b8c8c9005ba8"
        },
        "date": 1715580516394,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 388.0147976691906,
            "unit": "ns",
            "range": "± 2.8778295786328543"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.62763718196325,
            "unit": "ns",
            "range": "± 1.712811343600217"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 816.9608014424642,
            "unit": "ns",
            "range": "± 5.980512187457057"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 269.44915114130293,
            "unit": "ns",
            "range": "± 1.1688534966724036"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4ec3fd68b95f6d7d6f9aef30d54744143de0d802",
          "message": "feat: add mstest string-assert migration docs",
          "timestamp": "2024-05-13T06:29:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/331/commits/4ec3fd68b95f6d7d6f9aef30d54744143de0d802"
        },
        "date": 1715582360256,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.36984554926556,
            "unit": "ns",
            "range": "± 5.949282201832534"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.56468967029028,
            "unit": "ns",
            "range": "± 1.5086858405371733"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 765.2535060882568,
            "unit": "ns",
            "range": "± 3.9373221872077266"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.99269620577493,
            "unit": "ns",
            "range": "± 1.8672460190536642"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "34980e2a6713128edc65a5baaa2e639cf9753eae",
          "message": "feat: add initial nunit migration docs",
          "timestamp": "2024-05-13T06:50:53Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/332/commits/34980e2a6713128edc65a5baaa2e639cf9753eae"
        },
        "date": 1715591209004,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.13991435368854,
            "unit": "ns",
            "range": "± 2.184640590678245"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.8577758715703,
            "unit": "ns",
            "range": "± 0.8986576129838354"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 772.2416193644206,
            "unit": "ns",
            "range": "± 4.771295161883979"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 301.8617821931839,
            "unit": "ns",
            "range": "± 1.7168326966951688"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "195aa89410493695678fe9e681cf1401fe1e6424",
          "message": "feat: add initial nunit migration docs",
          "timestamp": "2024-05-13T06:50:53Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/332/commits/195aa89410493695678fe9e681cf1401fe1e6424"
        },
        "date": 1715591526661,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.3218713402748,
            "unit": "ns",
            "range": "± 6.91009694029052"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.67992036683216,
            "unit": "ns",
            "range": "± 2.6556813888759367"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 826.0007332393101,
            "unit": "ns",
            "range": "± 4.25600620647293"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.7395898929009,
            "unit": "ns",
            "range": "± 0.7078347935438063"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4d9ef730ad368814c7950cf5defcc3284db7b9ed",
          "message": "feat: add nunit null asserts migration docs",
          "timestamp": "2024-05-13T09:20:04Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/333/commits/4d9ef730ad368814c7950cf5defcc3284db7b9ed"
        },
        "date": 1715592520698,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 374.69700797398883,
            "unit": "ns",
            "range": "± 2.0451988319539356"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.249498907725,
            "unit": "ns",
            "range": "± 1.5987912591147455"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 779.160268942515,
            "unit": "ns",
            "range": "± 1.2115570795145254"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.73673462867737,
            "unit": "ns",
            "range": "± 1.0991404301572443"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a6effbc694a44efeaa688ec8a924cbc444fc123d",
          "message": "feat: add nunit IsEmpty asserts migration docs",
          "timestamp": "2024-05-13T09:35:23Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/334/commits/a6effbc694a44efeaa688ec8a924cbc444fc123d"
        },
        "date": 1715593603574,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.9116940131554,
            "unit": "ns",
            "range": "± 2.438366499968417"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.85316387812296,
            "unit": "ns",
            "range": "± 2.6231215970006083"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 771.4869242986043,
            "unit": "ns",
            "range": "± 5.768964885259408"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.8076237610408,
            "unit": "ns",
            "range": "± 1.2265053559783738"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "577d47e50ada2ea4bc93e4c2f697edd989b2cb74",
          "message": "feat: support nunit assert.that migration",
          "timestamp": "2024-05-13T10:04:00Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/335/commits/577d47e50ada2ea4bc93e4c2f697edd989b2cb74"
        },
        "date": 1715714735349,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.9907334327698,
            "unit": "ns",
            "range": "± 6.740891834170127"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.4140989303589,
            "unit": "ns",
            "range": "± 0.9242640908864198"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 784.4989744504293,
            "unit": "ns",
            "range": "± 4.3698211311181065"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.3307830651601,
            "unit": "ns",
            "range": "± 1.5868785855287943"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0a57aaddbf1b1340b3eeda1b84449fb777eeee00",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/0a57aaddbf1b1340b3eeda1b84449fb777eeee00"
        },
        "date": 1715749028851,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 402.22994723686804,
            "unit": "ns",
            "range": "± 4.265011847341135"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 247.91398712793986,
            "unit": "ns",
            "range": "± 2.057568032868997"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 790.4135604222615,
            "unit": "ns",
            "range": "± 4.876347486311556"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.2609277321742,
            "unit": "ns",
            "range": "± 0.7432609583877648"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a367c3a98cdfb842c4efa4e5c728571ca9b93d3b",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/a367c3a98cdfb842c4efa4e5c728571ca9b93d3b"
        },
        "date": 1715751080801,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.15644983450574,
            "unit": "ns",
            "range": "± 2.158956809526704"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.99497698148093,
            "unit": "ns",
            "range": "± 0.5160912376030059"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 784.9463763970596,
            "unit": "ns",
            "range": "± 1.937837873256811"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 268.2280689239502,
            "unit": "ns",
            "range": "± 2.456999839755343"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "aa3d069f2b66522ce732eed074b4bbdd4da76ba1",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/aa3d069f2b66522ce732eed074b4bbdd4da76ba1"
        },
        "date": 1715760175987,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 362.8750438349588,
            "unit": "ns",
            "range": "± 6.254257541418152"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 252.550655569349,
            "unit": "ns",
            "range": "± 2.023511697068229"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 765.8668382644653,
            "unit": "ns",
            "range": "± 4.401543002414709"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.8238418896993,
            "unit": "ns",
            "range": "± 1.6440604993209222"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ef28e6bf7ba2d0d00cbfac1a67e44248c400051f",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/ef28e6bf7ba2d0d00cbfac1a67e44248c400051f"
        },
        "date": 1715760730868,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 365.7872152669089,
            "unit": "ns",
            "range": "± 2.087873998546531"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 248.72171688079834,
            "unit": "ns",
            "range": "± 1.3356866003373788"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 763.3341737747193,
            "unit": "ns",
            "range": "± 4.157237180522442"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 263.14481581052144,
            "unit": "ns",
            "range": "± 2.497621882821489"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "6e5e3187481571f3373f40d202c06a7542d57fed",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/6e5e3187481571f3373f40d202c06a7542d57fed"
        },
        "date": 1715760870199,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 390.3957632609776,
            "unit": "ns",
            "range": "± 5.436815679285659"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.05857396125793,
            "unit": "ns",
            "range": "± 1.1062864644576973"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 818.7487916946411,
            "unit": "ns",
            "range": "± 1.0906374882480456"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.94924943263715,
            "unit": "ns",
            "range": "± 0.7434833879569398"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "6dcd836495a5882c43ce8ca2506d1e814bddbe91",
          "message": "feat: add missing nunit test cases for false assertions",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/337/commits/6dcd836495a5882c43ce8ca2506d1e814bddbe91"
        },
        "date": 1715763061807,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 393.4897079808371,
            "unit": "ns",
            "range": "± 2.724478687734818"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.72444756825763,
            "unit": "ns",
            "range": "± 0.596260948818539"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 770.7560320218404,
            "unit": "ns",
            "range": "± 4.698257814494611"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.94725792748588,
            "unit": "ns",
            "range": "± 2.342073033658406"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4370058bcd4812cac00ff14ee1ceca72bb041145",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/4370058bcd4812cac00ff14ee1ceca72bb041145"
        },
        "date": 1715764086185,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 370.66391130856107,
            "unit": "ns",
            "range": "± 5.910477169276498"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.67314713341847,
            "unit": "ns",
            "range": "± 1.494200362470633"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 780.0844293007484,
            "unit": "ns",
            "range": "± 1.0192530158076882"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 272.950266011556,
            "unit": "ns",
            "range": "± 1.810476147986236"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2fab815ee1194ef018c2f79e2124ad7ac02cf49d",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/2fab815ee1194ef018c2f79e2124ad7ac02cf49d"
        },
        "date": 1715770198905,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 372.6902872153691,
            "unit": "ns",
            "range": "± 2.31350121714834"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.7324956563803,
            "unit": "ns",
            "range": "± 1.6337704075230521"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 768.9486863454183,
            "unit": "ns",
            "range": "± 5.183756065715288"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.5461279428922,
            "unit": "ns",
            "range": "± 1.1647837116109072"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b9df354d2485132da7c6b89ac987dc29996413cf",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-14T20:09:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/b9df354d2485132da7c6b89ac987dc29996413cf"
        },
        "date": 1715771388892,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 378.0407654217311,
            "unit": "ns",
            "range": "± 5.938608915660253"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.1089319388072,
            "unit": "ns",
            "range": "± 2.882105024521896"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 913.8241927283151,
            "unit": "ns",
            "range": "± 6.776190828603572"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 271.0957284995488,
            "unit": "ns",
            "range": "± 2.46617936779647"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d24b8a2e3470525b0c21383ebe8e77caec4d4ba1",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-15T15:22:12Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/d24b8a2e3470525b0c21383ebe8e77caec4d4ba1"
        },
        "date": 1715837319348,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.63836867992694,
            "unit": "ns",
            "range": "± 3.5147002931265607"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.89112217085705,
            "unit": "ns",
            "range": "± 0.9771680840108306"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 802.5452899932861,
            "unit": "ns",
            "range": "± 5.845083606081587"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.0795421441396,
            "unit": "ns",
            "range": "± 1.9759805992150556"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "6637ac81a1ade7f7481f6f33a132d3e2b82c4022",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-15T15:22:12Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/6637ac81a1ade7f7481f6f33a132d3e2b82c4022"
        },
        "date": 1715837523974,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 395.38017341068814,
            "unit": "ns",
            "range": "± 1.6861649003666"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 249.42689377920968,
            "unit": "ns",
            "range": "± 1.848047681061109"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 752.416697722215,
            "unit": "ns",
            "range": "± 1.15403057689263"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.2217158476512,
            "unit": "ns",
            "range": "± 0.6947120347780891"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "50eabe640b0ba23bbf4fd4ba4f77072bc9896562",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-15T15:22:12Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/50eabe640b0ba23bbf4fd4ba4f77072bc9896562"
        },
        "date": 1715838355178,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 372.31089555422466,
            "unit": "ns",
            "range": "± 6.10988948334352"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.07526940565845,
            "unit": "ns",
            "range": "± 0.859449749742974"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 777.6040546099345,
            "unit": "ns",
            "range": "± 0.9640733591426699"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.83407360712687,
            "unit": "ns",
            "range": "± 2.022536450451624"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "9377c22d4f809ef5ad7c75a9de5c70deb14c0c8f",
          "message": "chore: diagnostic logs for dotnet format",
          "timestamp": "2024-05-15T15:22:12Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/336/commits/9377c22d4f809ef5ad7c75a9de5c70deb14c0c8f"
        },
        "date": 1715874416077,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.33946657180786,
            "unit": "ns",
            "range": "± 2.0746634666999744"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.2933724244436,
            "unit": "ns",
            "range": "± 2.0133719956297456"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 771.7855947567866,
            "unit": "ns",
            "range": "± 1.5895150099647106"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.93533093588692,
            "unit": "ns",
            "range": "± 0.5985940587508679"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "5b30058a2ae4a2397b29f4a6f4cdadd85d5404a1",
          "message": "feat: add missing nunit test cases for null assertions",
          "timestamp": "2024-05-16T18:04:54Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/338/commits/5b30058a2ae4a2397b29f4a6f4cdadd85d5404a1"
        },
        "date": 1715927652985,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 374.43360199247087,
            "unit": "ns",
            "range": "± 2.6463492788769547"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 270.82880708149503,
            "unit": "ns",
            "range": "± 1.1735919163976063"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 756.6121762593588,
            "unit": "ns",
            "range": "± 5.907861410785899"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.47271471757153,
            "unit": "ns",
            "range": "± 0.7221554738825346"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "77957edf5ed2279021d14a5d28783c2b8e162c4a",
          "message": "feat: add nunit assert.that empty assertions",
          "timestamp": "2024-05-17T06:39:59Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/339/commits/77957edf5ed2279021d14a5d28783c2b8e162c4a"
        },
        "date": 1715930523708,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.2731865814754,
            "unit": "ns",
            "range": "± 3.701266193193218"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.8025061448415,
            "unit": "ns",
            "range": "± 1.9710170393880901"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 786.6957598368327,
            "unit": "ns",
            "range": "± 5.968214354562042"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.8336833000183,
            "unit": "ns",
            "range": "± 2.1644205195333575"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "201c4c9257e8774c315d16d7e5c73f0b2ce32885",
          "message": "feat: add nunit assert.that zero assertions",
          "timestamp": "2024-05-17T07:28:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/340/commits/201c4c9257e8774c315d16d7e5c73f0b2ce32885"
        },
        "date": 1715942082852,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 370.53349308172864,
            "unit": "ns",
            "range": "± 1.285308391760605"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.13205407216,
            "unit": "ns",
            "range": "± 0.6336665611797705"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 780.687862102802,
            "unit": "ns",
            "range": "± 1.5549422830198383"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.15997774260387,
            "unit": "ns",
            "range": "± 0.5263984318244619"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "516ee982f51db5b5c1dbf7ef0119c33bdb43d947",
          "message": "feat: add nunit assert.that zero assertions",
          "timestamp": "2024-05-17T07:28:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/340/commits/516ee982f51db5b5c1dbf7ef0119c33bdb43d947"
        },
        "date": 1715947367059,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 361.12969984327043,
            "unit": "ns",
            "range": "± 3.253414354675808"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.12072558403014,
            "unit": "ns",
            "range": "± 0.6631692313817394"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 793.4514251073201,
            "unit": "ns",
            "range": "± 4.866284658069876"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.0276271343231,
            "unit": "ns",
            "range": "± 2.1073466377960446"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "c9e2087c1df14a5eb00023cfff040ba745b78249",
          "message": "feat: add nunit assert.that zero assertions",
          "timestamp": "2024-05-17T07:28:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/340/commits/c9e2087c1df14a5eb00023cfff040ba745b78249"
        },
        "date": 1715948604799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 369.71068410078686,
            "unit": "ns",
            "range": "± 1.3231581658792906"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.0775796254476,
            "unit": "ns",
            "range": "± 1.6369332033756812"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 765.4036056518555,
            "unit": "ns",
            "range": "± 4.284266724116204"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.00732475060684,
            "unit": "ns",
            "range": "± 1.4284635877902783"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "02ff90f5a8f95e48da7456ea2ab184727b05d1a5",
          "message": "feat: add nunit assert.that zero assertions",
          "timestamp": "2024-05-17T07:28:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/340/commits/02ff90f5a8f95e48da7456ea2ab184727b05d1a5"
        },
        "date": 1715948792725,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.01011580687305,
            "unit": "ns",
            "range": "± 4.184873200955649"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.4862832069397,
            "unit": "ns",
            "range": "± 1.9626700842943159"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 777.6748443331037,
            "unit": "ns",
            "range": "± 1.4282049501485907"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.0279746736799,
            "unit": "ns",
            "range": "± 1.6671068260562394"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0cafb7e32c045d17343d93709c98d406754e9311",
          "message": "feat: add nunit assert.that zero assertions",
          "timestamp": "2024-05-17T07:28:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/340/commits/0cafb7e32c045d17343d93709c98d406754e9311"
        },
        "date": 1715949771775,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.0199393544878,
            "unit": "ns",
            "range": "± 0.8104516812484481"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 265.77847684224446,
            "unit": "ns",
            "range": "± 1.4959778436636155"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 767.3669121424357,
            "unit": "ns",
            "range": "± 5.951851103853929"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.2719066143036,
            "unit": "ns",
            "range": "± 1.6723124570255774"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4374764480f767c76d36eca1312d016c033f3101",
          "message": "feat: add nunit assert.that zero assertions",
          "timestamp": "2024-05-17T07:28:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/340/commits/4374764480f767c76d36eca1312d016c033f3101"
        },
        "date": 1715949925234,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 359.7792872701372,
            "unit": "ns",
            "range": "± 5.781741311638148"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.33849736622403,
            "unit": "ns",
            "range": "± 1.3272558128115222"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 775.7165422757466,
            "unit": "ns",
            "range": "± 3.150167546728129"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.5604965845744,
            "unit": "ns",
            "range": "± 1.899519422779966"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "983486d94bf6a323b1864291d1784a2a82a43a50",
          "message": "feat: add nunit assert.that zero assertions",
          "timestamp": "2024-05-17T07:28:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/340/commits/983486d94bf6a323b1864291d1784a2a82a43a50"
        },
        "date": 1715950752822,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 399.8108483382634,
            "unit": "ns",
            "range": "± 1.9649362585494596"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.5654125213623,
            "unit": "ns",
            "range": "± 1.9164775803269982"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 761.6298689108628,
            "unit": "ns",
            "range": "± 0.9928430761509469"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 263.0224606990814,
            "unit": "ns",
            "range": "± 1.3839544545090388"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "5e32023694b830f2f0b26ce3abfb229b747c1309",
          "message": "feat: add nunit collectionassert.isempty assertions",
          "timestamp": "2024-05-17T13:04:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/341/commits/5e32023694b830f2f0b26ce3abfb229b747c1309"
        },
        "date": 1716056535821,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 382.84525572458904,
            "unit": "ns",
            "range": "± 5.708907667902611"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.94721225591806,
            "unit": "ns",
            "range": "± 0.8867549269573055"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 779.0971329762385,
            "unit": "ns",
            "range": "± 1.2508615276282247"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.53043018068587,
            "unit": "ns",
            "range": "± 1.7516617944647277"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "cc116c3376719a4915e12cf7851088c9e20d4c88",
          "message": "feat: add nunit collectionassert.isempty assertions",
          "timestamp": "2024-05-17T13:04:09Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/341/commits/cc116c3376719a4915e12cf7851088c9e20d4c88"
        },
        "date": 1716056885266,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.90713389714557,
            "unit": "ns",
            "range": "± 6.104902644763892"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.4431179682414,
            "unit": "ns",
            "range": "± 2.07728676718915"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 751.1962025960287,
            "unit": "ns",
            "range": "± 1.3384179281269348"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 247.87368590037028,
            "unit": "ns",
            "range": "± 0.9460473813310135"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d891dfffb666a2d4429fe9bb4bee406a0215545c",
          "message": "docs: Update NUnit Analyzer docs to NUnit3 Analyzer docs",
          "timestamp": "2024-05-18T18:35:34Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/342/commits/d891dfffb666a2d4429fe9bb4bee406a0215545c"
        },
        "date": 1716057760914,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.6995791026524,
            "unit": "ns",
            "range": "± 3.21409967481252"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.05494464238484,
            "unit": "ns",
            "range": "± 2.5395867103697696"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 785.8826703344073,
            "unit": "ns",
            "range": "± 2.5906805665692527"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 249.98497796058655,
            "unit": "ns",
            "range": "± 0.8628784227540168"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b654005cd07837a6081f799c68498dbc87827ebf",
          "message": "docs: Update NUnit Analyzer docs to NUnit3 Analyzer docs",
          "timestamp": "2024-05-18T18:35:34Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/342/commits/b654005cd07837a6081f799c68498dbc87827ebf"
        },
        "date": 1716057805862,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 372.29707905224393,
            "unit": "ns",
            "range": "± 6.400059151402974"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.51864493687947,
            "unit": "ns",
            "range": "± 2.7614436563599463"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 826.1653398105076,
            "unit": "ns",
            "range": "± 4.886494281964315"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 251.80769157409668,
            "unit": "ns",
            "range": "± 1.5332073891457778"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0b0923ee1b9fe33ddbb9b54ca4ffe954fa02fe08",
          "message": "feat: add basic docs for nunit 4",
          "timestamp": "2024-05-18T18:54:31Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/343/commits/0b0923ee1b9fe33ddbb9b54ca4ffe954fa02fe08"
        },
        "date": 1716098672851,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.8159443438053,
            "unit": "ns",
            "range": "± 7.108887778466319"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 272.2589978149959,
            "unit": "ns",
            "range": "± 1.5771735044723707"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.6797335942587,
            "unit": "ns",
            "range": "± 4.604574527748689"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.7180781364441,
            "unit": "ns",
            "range": "± 0.6636311942651388"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d2a7fe97022b9d54b9e2df67f347a40c0af247de",
          "message": "docs: support multiple failed old assertions in verifier",
          "timestamp": "2024-05-19T06:18:06Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/344/commits/d2a7fe97022b9d54b9e2df67f347a40c0af247de"
        },
        "date": 1716100110447,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 407.5690578142802,
            "unit": "ns",
            "range": "± 4.979833646536193"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.1722777230399,
            "unit": "ns",
            "range": "± 1.4468738861505295"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 779.6203789710999,
            "unit": "ns",
            "range": "± 4.500251332464041"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.93236838976543,
            "unit": "ns",
            "range": "± 1.8277481150738668"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "456bc007cbf7634b415ca2d24fa2ccb94a7ef4bd",
          "message": "docs: support multiple failed old assertions in verifier",
          "timestamp": "2024-05-19T06:18:06Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/344/commits/456bc007cbf7634b415ca2d24fa2ccb94a7ef4bd"
        },
        "date": 1716100404422,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 423.1698947319618,
            "unit": "ns",
            "range": "± 1.8247657772072432"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.47229687372845,
            "unit": "ns",
            "range": "± 0.5525654336102777"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 774.7086123625437,
            "unit": "ns",
            "range": "± 0.565552175973562"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.7016291618347,
            "unit": "ns",
            "range": "± 0.7654819337471073"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "fc4f4e6f36d1872aa76e91334bcbe5dd9ec127e1",
          "message": "feat: add docs for nunit 4",
          "timestamp": "2024-05-19T06:37:26Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/345/commits/fc4f4e6f36d1872aa76e91334bcbe5dd9ec127e1"
        },
        "date": 1716101153133,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 360.2009832492241,
            "unit": "ns",
            "range": "± 4.117108365787097"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.6300059556961,
            "unit": "ns",
            "range": "± 0.6103837577077883"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 764.7624008814494,
            "unit": "ns",
            "range": "± 5.7765340498992845"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.48374199867249,
            "unit": "ns",
            "range": "± 0.9523223215302777"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "3902ba550c053aeea6b2370c04b00c5ca899ddc4",
          "message": "feat: add nunit collection assert AreEqual",
          "timestamp": "2024-05-19T07:13:45Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/346/commits/3902ba550c053aeea6b2370c04b00c5ca899ddc4"
        },
        "date": 1716144068796,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 386.20790745417276,
            "unit": "ns",
            "range": "± 6.476131555159602"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 265.1351375579834,
            "unit": "ns",
            "range": "± 2.11556022950703"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 826.5076535542806,
            "unit": "ns",
            "range": "± 5.0973285727212865"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.4413762433188,
            "unit": "ns",
            "range": "± 1.18235204443471"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ed74029a606df42d9e0b69387a02795e1b6d1a84",
          "message": "feat: add nunit collection assert Contains",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/347/commits/ed74029a606df42d9e0b69387a02795e1b6d1a84"
        },
        "date": 1716181872971,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.78889519373575,
            "unit": "ns",
            "range": "± 4.241647539306021"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.35089370182584,
            "unit": "ns",
            "range": "± 1.0046600128292504"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.1513131005423,
            "unit": "ns",
            "range": "± 0.7514743605862326"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.4984543164571,
            "unit": "ns",
            "range": "± 2.3569429005852225"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d27fffc0f69aa4478e39c52f5dc877a2e9795bfc",
          "message": "feat: add nunit collection assert Contains",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/347/commits/d27fffc0f69aa4478e39c52f5dc877a2e9795bfc"
        },
        "date": 1716183361143,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 378.80209601720173,
            "unit": "ns",
            "range": "± 4.913204515866866"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.9447697003682,
            "unit": "ns",
            "range": "± 1.1395581540443753"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 772.9692850748698,
            "unit": "ns",
            "range": "± 6.200299134884942"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.05662020047507,
            "unit": "ns",
            "range": "± 2.1301506955971607"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "22fef627a681e07583bdd7903461e77f08461fa7",
          "message": "feat: add nunit collection assert Contains",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/347/commits/22fef627a681e07583bdd7903461e77f08461fa7"
        },
        "date": 1716186167336,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 370.01118727525073,
            "unit": "ns",
            "range": "± 1.2714753236253091"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.37893487612408,
            "unit": "ns",
            "range": "± 1.1401051805553655"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 780.0234124319894,
            "unit": "ns",
            "range": "± 0.7673672725779512"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.867359439532,
            "unit": "ns",
            "range": "± 0.5441977872672396"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e53f8beb24bec2d1811ac98a620aace2271f7db7",
          "message": "feat: add nunit collection assert Contains",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/347/commits/e53f8beb24bec2d1811ac98a620aace2271f7db7"
        },
        "date": 1716186364458,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 379.0237051486969,
            "unit": "ns",
            "range": "± 4.005039231231253"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.84048288209098,
            "unit": "ns",
            "range": "± 1.1068466070839564"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 793.2368755340576,
            "unit": "ns",
            "range": "± 5.3308707316876145"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.3116580418178,
            "unit": "ns",
            "range": "± 0.36330690812075117"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "890f14f8f1f0338c7f4c7ca160588f6c5b2071d4",
          "message": "chore: run tests in parallel",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/348/commits/890f14f8f1f0338c7f4c7ca160588f6c5b2071d4"
        },
        "date": 1716186690908,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 361.86576922734577,
            "unit": "ns",
            "range": "± 2.6370072311275017"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.1012507847377,
            "unit": "ns",
            "range": "± 0.8981819501959162"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 764.8137301445007,
            "unit": "ns",
            "range": "± 3.53703413364837"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.567304281088,
            "unit": "ns",
            "range": "± 1.013417061940565"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "61210a729af2e3c114b4fc85064a78f4cf81c75c",
          "message": "chore: run tests in parallel",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/348/commits/61210a729af2e3c114b4fc85064a78f4cf81c75c"
        },
        "date": 1716187579187,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.0852766770583,
            "unit": "ns",
            "range": "± 1.823766267276134"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.1785656724657,
            "unit": "ns",
            "range": "± 2.168130997341377"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.4591042836507,
            "unit": "ns",
            "range": "± 4.157827606670153"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.68347682271684,
            "unit": "ns",
            "range": "± 1.485610246004405"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d0d7782dc7cb3caf478757c7fd54fd3ec1ff5d12",
          "message": "feat: add nunit collection assert Contains",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/347/commits/d0d7782dc7cb3caf478757c7fd54fd3ec1ff5d12"
        },
        "date": 1716187590461,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.15212385995045,
            "unit": "ns",
            "range": "± 5.610234370249183"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.71273137972906,
            "unit": "ns",
            "range": "± 1.166125446974863"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 774.863811302185,
            "unit": "ns",
            "range": "± 4.80500081802851"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.31332364082334,
            "unit": "ns",
            "range": "± 2.326399929027713"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "773fb4e50667fa388c608e52cea895e1333eaf6a",
          "message": "chore: run tests in parallel",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/348/commits/773fb4e50667fa388c608e52cea895e1333eaf6a"
        },
        "date": 1716188097589,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 375.20741182963053,
            "unit": "ns",
            "range": "± 6.515961067178907"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.32796039948096,
            "unit": "ns",
            "range": "± 0.5386893999485596"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 779.8462828122653,
            "unit": "ns",
            "range": "± 2.54819444103329"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.4740147957435,
            "unit": "ns",
            "range": "± 0.764169904766314"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "580d73546f4994feb2d41c4b4879ab8b522a8476",
          "message": "chore: run tests in parallel",
          "timestamp": "2024-05-19T18:46:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/348/commits/580d73546f4994feb2d41c4b4879ab8b522a8476"
        },
        "date": 1716194747935,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.5348129089062,
            "unit": "ns",
            "range": "± 3.841874940832779"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.38609545571464,
            "unit": "ns",
            "range": "± 1.6503942628449324"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 772.0538132031759,
            "unit": "ns",
            "range": "± 1.3124597000892342"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.17353296279907,
            "unit": "ns",
            "range": "± 0.8256635931288369"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f387bad253379dfcb80f736e3dcd92f5971431f0",
          "message": "feat: add nunit collection assert Contains",
          "timestamp": "2024-05-20T09:06:08Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/347/commits/f387bad253379dfcb80f736e3dcd92f5971431f0"
        },
        "date": 1716200416946,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 371.1270456314087,
            "unit": "ns",
            "range": "± 3.7217026540667497"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 295.0480241934458,
            "unit": "ns",
            "range": "± 2.1648034014447033"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.0278714043753,
            "unit": "ns",
            "range": "± 7.699340098602921"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.3774221965245,
            "unit": "ns",
            "range": "± 0.5502918967776398"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "d24d2a1c733d4eab6b2c1ffc957fdfdcf5c84444",
          "message": "feat: add nunit collection assert AllItemsAreInstancesOfType",
          "timestamp": "2024-05-20T10:36:02Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/349/commits/d24d2a1c733d4eab6b2c1ffc957fdfdcf5c84444"
        },
        "date": 1716229859945,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 368.80467141591583,
            "unit": "ns",
            "range": "± 2.117134809877977"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.63758007685342,
            "unit": "ns",
            "range": "± 0.704258834323594"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 849.9827525456747,
            "unit": "ns",
            "range": "± 9.457592585480828"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 254.03331453459603,
            "unit": "ns",
            "range": "± 2.1311002696593593"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4fa5278ccf05d21c4ed2f5172b10191fcc9b5f6c",
          "message": "feat: add nunit assert AreNotSame",
          "timestamp": "2024-05-20T18:42:30Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/350/commits/4fa5278ccf05d21c4ed2f5172b10191fcc9b5f6c"
        },
        "date": 1716235926718,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 376.9706227382024,
            "unit": "ns",
            "range": "± 2.282703546510009"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.932183946882,
            "unit": "ns",
            "range": "± 1.941159631775995"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 753.5506613413493,
            "unit": "ns",
            "range": "± 4.263079067376245"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 251.70980504842905,
            "unit": "ns",
            "range": "± 0.8971330949027955"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "bbd8b360baaab8f68738bd71ea738d5266d7d40e",
          "message": "tests: add mtest tests for generic Assert.IsNotInstanceOfType",
          "timestamp": "2024-05-20T18:42:30Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/351/commits/bbd8b360baaab8f68738bd71ea738d5266d7d40e"
        },
        "date": 1716236272177,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 365.46841771262035,
            "unit": "ns",
            "range": "± 3.9445832925921067"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.64653844833373,
            "unit": "ns",
            "range": "± 2.2957926954512455"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 751.4272858755929,
            "unit": "ns",
            "range": "± 2.041523928903711"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.03897256851195,
            "unit": "ns",
            "range": "± 1.8253377930180996"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "3c087994663a6e010ee98edc63294fbabfc8e191",
          "message": "feat: add nunit collection asserts AllItemsAreNotNull & AllItemsAreUnique",
          "timestamp": "2024-05-21T12:12:39Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/352/commits/3c087994663a6e010ee98edc63294fbabfc8e191"
        },
        "date": 1716361413916,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 374.7937291218684,
            "unit": "ns",
            "range": "± 2.7041533862275156"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 251.84067719323295,
            "unit": "ns",
            "range": "± 1.7839878993453007"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.0119932174682,
            "unit": "ns",
            "range": "± 5.788138295458007"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.80276211102804,
            "unit": "ns",
            "range": "± 2.533959187085462"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2b6a194dd2eeb1fa5e58cc9a211151516aa13c28",
          "message": "feat: add nunit collection asserts AllItemsAreNotNull & AllItemsAreUnique",
          "timestamp": "2024-05-21T12:12:39Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/352/commits/2b6a194dd2eeb1fa5e58cc9a211151516aa13c28"
        },
        "date": 1716369730800,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 377.5952978134155,
            "unit": "ns",
            "range": "± 1.736464693824055"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.8934231122335,
            "unit": "ns",
            "range": "± 2.003442324708718"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 760.0640357562473,
            "unit": "ns",
            "range": "± 6.948580306263017"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.3848084303049,
            "unit": "ns",
            "range": "± 0.815456087923234"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "bf3fbc423b89c5f6eb4247128b44634faee12cc7",
          "message": "chore: nunit backlog StringAssert / Assert",
          "timestamp": "2024-05-22T09:28:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/353/commits/bf3fbc423b89c5f6eb4247128b44634faee12cc7"
        },
        "date": 1716375521601,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 370.85971630414326,
            "unit": "ns",
            "range": "± 3.680788699268201"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.4894259134928,
            "unit": "ns",
            "range": "± 1.9804045156154522"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 851.4115339914957,
            "unit": "ns",
            "range": "± 3.794728474442322"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.676305605815,
            "unit": "ns",
            "range": "± 1.4013222712570785"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "02556b1f5a327c40305c33e325e1ec56c8441162",
          "message": "chore: nunit backlog StringAssert / Assert",
          "timestamp": "2024-05-22T09:28:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/353/commits/02556b1f5a327c40305c33e325e1ec56c8441162"
        },
        "date": 1716375538988,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 365.89693017800647,
            "unit": "ns",
            "range": "± 2.9940813559851125"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 252.85692348847022,
            "unit": "ns",
            "range": "± 1.2749565633986233"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.4318609237671,
            "unit": "ns",
            "range": "± 4.558945528248536"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.040629418691,
            "unit": "ns",
            "range": "± 1.9698341518329179"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f4ff823be02315df22ae89d6b14d5c996d9f2f3c",
          "message": "feat: ignore more nunit assert methods",
          "timestamp": "2024-05-22T10:59:50Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/354/commits/f4ff823be02315df22ae89d6b14d5c996d9f2f3c"
        },
        "date": 1716441682845,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 363.99295142292976,
            "unit": "ns",
            "range": "± 6.49407523610189"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.1575448513031,
            "unit": "ns",
            "range": "± 0.7900088341838495"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 784.1755163486188,
            "unit": "ns",
            "range": "± 4.094026565436446"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 268.3124672730764,
            "unit": "ns",
            "range": "± 2.3470490558306687"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "c24e4eff7a941b6bee48b7d4f9bb96d929533f0c",
          "message": "chore: refactor chained nunit assertions (inspired by https://github.com/meziantou/Meziantou.FluentAssertionsAnalyzers/blob/main/Meziantou.FluentAssertionsAnalyzers/NunitAssertAnalyzerCodeFixProvider.cs)",
          "timestamp": "2024-05-23T05:47:52Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/355/commits/c24e4eff7a941b6bee48b7d4f9bb96d929533f0c"
        },
        "date": 1716486500087,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 379.14482962290447,
            "unit": "ns",
            "range": "± 5.647690621410266"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.6622112592061,
            "unit": "ns",
            "range": "± 2.1941713236350044"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 769.4707897822062,
            "unit": "ns",
            "range": "± 5.545118854270183"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 293.8566042014531,
            "unit": "ns",
            "range": "± 1.2321073057591152"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "42c7a52ed5e243e66d05aa4fc2af0f7a601383f9",
          "message": "chore: refactor chained nunit assertions (inspired by https://github.com/meziantou/Meziantou.FluentAssertionsAnalyzers/blob/main/Meziantou.FluentAssertionsAnalyzers/NunitAssertAnalyzerCodeFixProvider.cs)",
          "timestamp": "2024-05-23T05:47:52Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/355/commits/42c7a52ed5e243e66d05aa4fc2af0f7a601383f9"
        },
        "date": 1716489601434,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 403.08278054457446,
            "unit": "ns",
            "range": "± 2.9698012503813653"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 289.67518566449485,
            "unit": "ns",
            "range": "± 4.72102844248769"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 851.4061676661173,
            "unit": "ns",
            "range": "± 6.209954886217928"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 285.11160838603973,
            "unit": "ns",
            "range": "± 5.621385947906297"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "014c483dbe4e4afc1fdf426629ef8824301c3cac",
          "message": "Feat/nunit-assert-that-tips",
          "timestamp": "2024-05-23T18:44:42Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/356/commits/014c483dbe4e4afc1fdf426629ef8824301c3cac"
        },
        "date": 1716527835323,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 372.575527493159,
            "unit": "ns",
            "range": "± 4.3605164857163645"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.6206229527791,
            "unit": "ns",
            "range": "± 0.903800601328039"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 777.787451335362,
            "unit": "ns",
            "range": "± 4.499254310251811"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 267.65759914716085,
            "unit": "ns",
            "range": "± 0.801929197927695"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e0f90bcaea5a8f144a4124d38c08cc9db97d5ebc",
          "message": "chore: extract nunit3 docs tests to separete test-project",
          "timestamp": "2024-05-24T05:24:04Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/357/commits/e0f90bcaea5a8f144a4124d38c08cc9db97d5ebc"
        },
        "date": 1716541118329,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 378.1246285041173,
            "unit": "ns",
            "range": "± 2.681082309025242"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.4110924243927,
            "unit": "ns",
            "range": "± 1.449865790369887"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 805.5331201553345,
            "unit": "ns",
            "range": "± 0.9020290841550754"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.3507042848147,
            "unit": "ns",
            "range": "± 1.500603199652116"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f5911ba387544d62d9b77b16a1781430a16cf0bc",
          "message": "chore: refactor chained nunit assertions",
          "timestamp": "2024-05-24T09:04:57Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/358/commits/f5911ba387544d62d9b77b16a1781430a16cf0bc"
        },
        "date": 1716555398791,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 388.7243905365467,
            "unit": "ns",
            "range": "± 7.235897216224535"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.33100700378418,
            "unit": "ns",
            "range": "± 1.5207071574908768"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 768.4853268941243,
            "unit": "ns",
            "range": "± 7.818936136319387"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 246.94003578821818,
            "unit": "ns",
            "range": "± 1.8756649972563708"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "3131a5d2a4a706a53f9859b22145f358dac3965b",
          "message": "feat: add nunit Is.GreaterThan, Is.GreaterThanOrEqualTo, Is.LessThan & Is.LessThanOrEqualTo",
          "timestamp": "2024-05-24T13:01:31Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/359/commits/3131a5d2a4a706a53f9859b22145f358dac3965b"
        },
        "date": 1716557419165,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 383.08230900764465,
            "unit": "ns",
            "range": "± 2.7386309323042357"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.4477579752604,
            "unit": "ns",
            "range": "± 3.4445678676622613"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 776.0399351801191,
            "unit": "ns",
            "range": "± 6.769561851599325"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.7246756003453,
            "unit": "ns",
            "range": "± 1.5823618519566482"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "949b9220c9ffb7f9ed3d4c4047c127daf14ab67e",
          "message": "feat: add nunit Is.GreaterThan, Is.GreaterThanOrEqualTo, Is.LessThan & Is.LessThanOrEqualTo",
          "timestamp": "2024-05-24T13:01:31Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/359/commits/949b9220c9ffb7f9ed3d4c4047c127daf14ab67e"
        },
        "date": 1716557672768,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 373.07240458897184,
            "unit": "ns",
            "range": "± 5.2512003730392225"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.8337224324544,
            "unit": "ns",
            "range": "± 0.9294531705941602"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 772.3686094284058,
            "unit": "ns",
            "range": "± 6.333860055614856"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 263.6875648021698,
            "unit": "ns",
            "range": "± 1.6252398022614167"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4f81f440262d44efda8529f4fa1d3a9bb4e18f0e",
          "message": "feat: add nunit Is.GreaterThan, Is.GreaterThanOrEqualTo, Is.LessThan & Is.LessThanOrEqualTo",
          "timestamp": "2024-05-24T13:01:31Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/359/commits/4f81f440262d44efda8529f4fa1d3a9bb4e18f0e"
        },
        "date": 1716558359789,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 367.749356343196,
            "unit": "ns",
            "range": "± 3.0539303418435546"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.58464950781604,
            "unit": "ns",
            "range": "± 0.7763680414201821"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 773.7395739555359,
            "unit": "ns",
            "range": "± 5.039102167285251"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.377264719743,
            "unit": "ns",
            "range": "± 1.0815217061108517"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "1d5c0b84ac15e1440654b9e5f45f547b4e640fff",
          "message": "feat: add nunit collection Assert.That Is.EqualTo",
          "timestamp": "2024-05-26T04:53:17Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/360/commits/1d5c0b84ac15e1440654b9e5f45f547b4e640fff"
        },
        "date": 1716744125673,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 433.3766399542491,
            "unit": "ns",
            "range": "± 4.229462603460341"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.68562012452347,
            "unit": "ns",
            "range": "± 1.0165409615844814"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 765.1670917102268,
            "unit": "ns",
            "range": "± 2.536212537782651"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.08564081192014,
            "unit": "ns",
            "range": "± 1.7757956767366188"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f903563a07b214584412786f5de9ded1b2f34c5e",
          "message": "feat: add nunit collection Assert.That contains item",
          "timestamp": "2024-05-26T17:27:53Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/361/commits/f903563a07b214584412786f5de9ded1b2f34c5e"
        },
        "date": 1716746288277,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 374.01300648542554,
            "unit": "ns",
            "range": "± 3.6081803542621853"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.34859241758073,
            "unit": "ns",
            "range": "± 0.7572541195372846"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 802.1115074157715,
            "unit": "ns",
            "range": "± 0.85949122750272"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.1226004270407,
            "unit": "ns",
            "range": "± 0.48193234648945626"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "206c30216286a9fc2f685740d86f8e9c280128ea",
          "message": "feat: add nunit collection Assert.That contains item",
          "timestamp": "2024-05-26T17:27:53Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/361/commits/206c30216286a9fc2f685740d86f8e9c280128ea"
        },
        "date": 1716747555767,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 370.54969423157826,
            "unit": "ns",
            "range": "± 1.5525823544305342"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.657485631796,
            "unit": "ns",
            "range": "± 0.4693720942572531"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 757.7695305164044,
            "unit": "ns",
            "range": "± 1.4093537815247754"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.7588576536912,
            "unit": "ns",
            "range": "± 1.0020901030832265"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "16d5463513feab9d9bd819ca08c42f09125f51ca",
          "message": "feat: add nunit collection Assert.That All InstanceOf",
          "timestamp": "2024-05-26T18:34:38Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/362/commits/16d5463513feab9d9bd819ca08c42f09125f51ca"
        },
        "date": 1716925950968,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 379.96623192514693,
            "unit": "ns",
            "range": "± 4.928052788444339"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 273.4088964859645,
            "unit": "ns",
            "range": "± 0.3894278441361336"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 788.0915702501933,
            "unit": "ns",
            "range": "± 5.966470118199693"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.98922216097515,
            "unit": "ns",
            "range": "± 2.4726146853583684"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "59c4a68001b9e8a6da404ec6822c469bc6eb7d3c",
          "message": "chore: update tests project to dotnet 8",
          "timestamp": "2024-05-29T04:58:30Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/363/commits/59c4a68001b9e8a6da404ec6822c469bc6eb7d3c"
        },
        "date": 1716961110564,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 273.3798803647359,
            "unit": "ns",
            "range": "± 2.2039886617082045"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 272.6961095968882,
            "unit": "ns",
            "range": "± 1.4092898099112037"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 270.63907106717426,
            "unit": "ns",
            "range": "± 1.6262879979974727"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.96129849978857,
            "unit": "ns",
            "range": "± 1.355018678512236"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f7a03a6d30cd27654bf99f047cee97da3d19a1eb",
          "message": "feat: add nunit collection Assert.That OnlyHaveUniqueItems & NotContainNulls",
          "timestamp": "2024-05-30T13:41:47Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/364/commits/f7a03a6d30cd27654bf99f047cee97da3d19a1eb"
        },
        "date": 1717169546795,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 275.06594511667885,
            "unit": "ns",
            "range": "± 2.495509592848537"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.11364766756694,
            "unit": "ns",
            "range": "± 0.7200397721556167"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 268.1625934441884,
            "unit": "ns",
            "range": "± 0.5299758393078603"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.45852251847583,
            "unit": "ns",
            "range": "± 0.3068342344133781"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "4dd7121970a6b916245059d74b862f2102d990cd",
          "message": "feat: add nunit Assert.That Is.AtMot & Is.AtLeast",
          "timestamp": "2024-05-31T15:48:45Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/365/commits/4dd7121970a6b916245059d74b862f2102d990cd"
        },
        "date": 1717171155035,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.43724921544396,
            "unit": "ns",
            "range": "± 1.8134933488091096"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 252.45459901369534,
            "unit": "ns",
            "range": "± 0.9318253158268687"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.9157971382141,
            "unit": "ns",
            "range": "± 1.7186998884721405"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.48914658228557,
            "unit": "ns",
            "range": "± 1.7097071891640303"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b40c99faa658e1d4cad13f30c6b1fc65ab9285ae",
          "message": "feat: add xunit docs",
          "timestamp": "2024-06-02T20:48:15Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/366/commits/b40c99faa658e1d4cad13f30c6b1fc65ab9285ae"
        },
        "date": 1717398037596,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.80448378835405,
            "unit": "ns",
            "range": "± 1.6749627603344102"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 277.2120503645677,
            "unit": "ns",
            "range": "± 1.0841105075026733"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 269.6017851829529,
            "unit": "ns",
            "range": "± 0.47489250257134713"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.6753932952881,
            "unit": "ns",
            "range": "± 2.3963129532861154"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "484c6ea4e7a9c43786c0caa2698f3da246e949c8",
          "message": "docs: rename mstest function docs",
          "timestamp": "2024-06-03T07:11:59Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/367/commits/484c6ea4e7a9c43786c0caa2698f3da246e949c8"
        },
        "date": 1717399063799,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 275.64646890958153,
            "unit": "ns",
            "range": "± 2.849086607909288"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.49986355645314,
            "unit": "ns",
            "range": "± 0.404773170094223"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.7483423096793,
            "unit": "ns",
            "range": "± 0.8465413855326658"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.20152854919434,
            "unit": "ns",
            "range": "± 0.4267625845554186"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f1a8220187e33e3acba6f01c6d37494d9f271fa4",
          "message": "feat: add xunit assert docs",
          "timestamp": "2024-06-03T08:52:03Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/368/commits/f1a8220187e33e3acba6f01c6d37494d9f271fa4"
        },
        "date": 1717418409541,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 270.22616594178334,
            "unit": "ns",
            "range": "± 3.227875794911147"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.93389816284179,
            "unit": "ns",
            "range": "± 1.1409721332920537"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 280.4354031426566,
            "unit": "ns",
            "range": "± 1.042186945411022"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.7431929792677,
            "unit": "ns",
            "range": "± 1.0824012223324084"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "dc7fa505fe556906309c956a68a94718e427064e",
          "message": "feat: Rewrite parameters order when handling constant values in assertions",
          "timestamp": "2024-06-05T03:31:47Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/370/commits/dc7fa505fe556906309c956a68a94718e427064e"
        },
        "date": 1717654183901,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 277.4219164450963,
            "unit": "ns",
            "range": "± 0.4405683285957264"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.85171893437706,
            "unit": "ns",
            "range": "± 1.840810181982476"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 270.5641347169876,
            "unit": "ns",
            "range": "± 0.6128572534776652"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.8333321901468,
            "unit": "ns",
            "range": "± 0.7468406330393461"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "706ee8357693a575e7ba5489ba3e0724f476db8f",
          "message": "feat: Rewrite parameters order when handling constant values in assertions",
          "timestamp": "2024-06-05T03:31:47Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/370/commits/706ee8357693a575e7ba5489ba3e0724f476db8f"
        },
        "date": 1717654315329,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 278.51084052599396,
            "unit": "ns",
            "range": "± 0.8272668934755698"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.6238853931427,
            "unit": "ns",
            "range": "± 2.103229349117547"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 270.46870438257855,
            "unit": "ns",
            "range": "± 1.414162261827548"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.1378396987915,
            "unit": "ns",
            "range": "± 1.8095311254080215"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "e48ab79780c16ce38a5317816aafba3d31f42d16",
          "message": "feat: Rewrite parameters order when handling constant values in assertions",
          "timestamp": "2024-06-05T03:31:47Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/370/commits/e48ab79780c16ce38a5317816aafba3d31f42d16"
        },
        "date": 1717670832160,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 270.10058491570607,
            "unit": "ns",
            "range": "± 0.901206597377803"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.88331033633307,
            "unit": "ns",
            "range": "± 1.3180526826381895"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 274.26537882364715,
            "unit": "ns",
            "range": "± 0.4987042431513764"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.2961053530375,
            "unit": "ns",
            "range": "± 2.3833563235976887"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "5e7d3c9459eb1eaf98af3f1c49c2da68847cffe2",
          "message": "feat: ignore mstest Assert.Fail & Assert.Inconclusive methods",
          "timestamp": "2024-06-06T13:35:10Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/371/commits/5e7d3c9459eb1eaf98af3f1c49c2da68847cffe2"
        },
        "date": 1717681559182,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 281.87409503119335,
            "unit": "ns",
            "range": "± 1.5615195819647962"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.6094022818974,
            "unit": "ns",
            "range": "± 0.5882118721712186"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 271.5161082903544,
            "unit": "ns",
            "range": "± 1.8771259920495962"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.2488171032497,
            "unit": "ns",
            "range": "± 1.2152489027897306"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a6202dfe3faf0bc0385180d7d3ee06f480cd5d47",
          "message": "feat: NUnit Rewrite parameters order when handling constant values in assertions",
          "timestamp": "2024-06-09T01:44:41Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/372/commits/a6202dfe3faf0bc0385180d7d3ee06f480cd5d47"
        },
        "date": 1717963324079,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 279.8634207248688,
            "unit": "ns",
            "range": "± 6.6865657785420325"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.56212056477864,
            "unit": "ns",
            "range": "± 1.1563918846968482"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 271.8319597085317,
            "unit": "ns",
            "range": "± 2.5521559705271817"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.13195437651413,
            "unit": "ns",
            "range": "± 1.1056828482824592"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "62f96e6147b8fa974bcf3280bc4fb891732183a5",
          "message": "tests: add examples for excluding assert methods from analyzer",
          "timestamp": "2024-06-16T06:40:57Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/376/commits/62f96e6147b8fa974bcf3280bc4fb891732183a5"
        },
        "date": 1720774703276,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 284.9769291480382,
            "unit": "ns",
            "range": "± 0.6721983505652164"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 269.075607912881,
            "unit": "ns",
            "range": "± 0.7179374039001669"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 267.48236378033954,
            "unit": "ns",
            "range": "± 0.5691195132951067"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.11840495696435,
            "unit": "ns",
            "range": "± 0.9555961129155001"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "6dabdb361b1f608eb8b04ea6933e52dfd4e3168f",
          "message": "docs: fix readme styling",
          "timestamp": "2024-07-12T09:02:31Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/377/commits/6dabdb361b1f608eb8b04ea6933e52dfd4e3168f"
        },
        "date": 1720775168190,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 274.93698986371356,
            "unit": "ns",
            "range": "± 1.967645938550212"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 253.00628892580667,
            "unit": "ns",
            "range": "± 2.4313559567319634"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.46967256986176,
            "unit": "ns",
            "range": "± 0.8713881041930618"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.4331742354802,
            "unit": "ns",
            "range": "± 0.9326728773535253"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0f755881a21faae2837de7601fb8ddbcf0610066",
          "message": "feat: Fix dictionary custom methods false diagnostics",
          "timestamp": "2024-07-12T09:29:06Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/379/commits/0f755881a21faae2837de7601fb8ddbcf0610066"
        },
        "date": 1721381234684,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 313.3065268675486,
            "unit": "ns",
            "range": "± 5.585405342663488"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.8075327532632,
            "unit": "ns",
            "range": "± 1.8540386476554565"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 273.89558060963947,
            "unit": "ns",
            "range": "± 2.9516794796938988"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.72228415195758,
            "unit": "ns",
            "range": "± 1.5410150654373933"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "94d3e6e2e05b5f3efcd2db1ff6ff320d975e4510",
          "message": "feat: Fix dictionary custom methods false diagnostics",
          "timestamp": "2024-07-12T09:29:06Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/379/commits/94d3e6e2e05b5f3efcd2db1ff6ff320d975e4510"
        },
        "date": 1721381384460,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.2401241362095,
            "unit": "ns",
            "range": "± 5.176385917249004"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.16053581237793,
            "unit": "ns",
            "range": "± 2.4116963579848743"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 269.4840398018177,
            "unit": "ns",
            "range": "± 0.9053070774926189"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 256.86926651000977,
            "unit": "ns",
            "range": "± 1.379355342583156"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "fa8e9591647e09509f683016dcdaa5193456773f",
          "message": "feat: Fix dictionary custom methods false diagnostics",
          "timestamp": "2024-07-12T09:29:06Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/379/commits/fa8e9591647e09509f683016dcdaa5193456773f"
        },
        "date": 1721381781524,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 271.4611343656267,
            "unit": "ns",
            "range": "± 3.658291881076042"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.24639372030896,
            "unit": "ns",
            "range": "± 0.8308473358203878"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.20388851165774,
            "unit": "ns",
            "range": "± 2.3478132702505103"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.1564182758331,
            "unit": "ns",
            "range": "± 1.9907956609502038"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "3e82d7dd03d245797bdbb57dd550e34fbb1f94e0",
          "message": "feat: Fix dictionary custom methods false diagnostics",
          "timestamp": "2024-07-12T09:29:06Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/379/commits/3e82d7dd03d245797bdbb57dd550e34fbb1f94e0"
        },
        "date": 1721382082714,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 294.18730820142304,
            "unit": "ns",
            "range": "± 1.8089708785337815"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.07356740633645,
            "unit": "ns",
            "range": "± 2.734411273352943"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 267.47755698057324,
            "unit": "ns",
            "range": "± 0.6286981652668613"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.89313275019327,
            "unit": "ns",
            "range": "± 2.218713017459838"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "61a8c87df4912fa52b516a07d649d0ecdc3feb4b",
          "message": "chore: cleanup benchmark test project",
          "timestamp": "2024-07-19T10:20:01Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/380/commits/61a8c87df4912fa52b516a07d649d0ecdc3feb4b"
        },
        "date": 1721393790985,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 384.13066108410175,
            "unit": "ns",
            "range": "± 2.9420917098242367"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 366.11791528066,
            "unit": "ns",
            "range": "± 1.9135806786461362"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 790.7641795703342,
            "unit": "ns",
            "range": "± 5.630508067062669"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 806.8412814458211,
            "unit": "ns",
            "range": "± 4.900626464767585"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "50dd76f8ab2f0807a05ad43844970c5d943af049",
          "message": "chore: use Directory.Packages.props",
          "timestamp": "2024-09-03T14:24:37Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/381/commits/50dd76f8ab2f0807a05ad43844970c5d943af049"
        },
        "date": 1726222285302,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 282.27617045549243,
            "unit": "ns",
            "range": "± 1.3924782551870154"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.6897740205129,
            "unit": "ns",
            "range": "± 3.38622338258901"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.5715435232435,
            "unit": "ns",
            "range": "± 1.4804413534515084"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.6781645502363,
            "unit": "ns",
            "range": "± 2.098346116943775"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ec3963ac1709140f2d47bdc0366101c314a613af",
          "message": "chore: use Directory.Packages.props",
          "timestamp": "2024-09-03T14:24:37Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/381/commits/ec3963ac1709140f2d47bdc0366101c314a613af"
        },
        "date": 1726222299765,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 264.48107637677873,
            "unit": "ns",
            "range": "± 4.034303546439501"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.7435036046164,
            "unit": "ns",
            "range": "± 1.5242693780574332"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.72442463239037,
            "unit": "ns",
            "range": "± 2.055590869786869"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 249.5407815660749,
            "unit": "ns",
            "range": "± 2.7350747328129223"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "dd973c29bb122590835b7dfb646a495cf9507fce",
          "message": "chore: use Directory.Packages.props",
          "timestamp": "2024-09-03T14:24:37Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/381/commits/dd973c29bb122590835b7dfb646a495cf9507fce"
        },
        "date": 1726223777392,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 264.13424815450395,
            "unit": "ns",
            "range": "± 2.179678221150589"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.34285963376362,
            "unit": "ns",
            "range": "± 1.8235529596817208"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 267.70568771362304,
            "unit": "ns",
            "range": "± 2.577430960540557"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.57110449245997,
            "unit": "ns",
            "range": "± 1.1777333669397492"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0db321a7c5ec31bcbec5abdd986178bcb73900af",
          "message": "chore: update dependencies",
          "timestamp": "2024-09-13T10:53:28Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/382/commits/0db321a7c5ec31bcbec5abdd986178bcb73900af"
        },
        "date": 1726225280246,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 327.31157616206576,
            "unit": "ns",
            "range": "± 2.769431175006047"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 313.5343013604482,
            "unit": "ns",
            "range": "± 2.1726427377117528"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 316.8655214945475,
            "unit": "ns",
            "range": "± 2.710037959340644"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 316.2736637274424,
            "unit": "ns",
            "range": "± 2.33801175207845"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "aa0dae22cf2ecf81a929ce7506f09fd6f823e927",
          "message": "chore: update dependencies",
          "timestamp": "2024-09-13T10:53:28Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/382/commits/aa0dae22cf2ecf81a929ce7506f09fd6f823e927"
        },
        "date": 1726226098093,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 306.22498634883334,
            "unit": "ns",
            "range": "± 3.1641283719058366"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 335.6170897143228,
            "unit": "ns",
            "range": "± 0.9250262577050813"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 303.1884794076284,
            "unit": "ns",
            "range": "± 2.523032960539311"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 345.9834568500519,
            "unit": "ns",
            "range": "± 2.0567312780758407"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "7bde90173bf328a45a2259c028ae8c97bb700beb",
          "message": "chore: update dependencies",
          "timestamp": "2024-09-13T10:53:28Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/382/commits/7bde90173bf328a45a2259c028ae8c97bb700beb"
        },
        "date": 1726232860301,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 309.2917663867657,
            "unit": "ns",
            "range": "± 2.478700689035365"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 305.60126308032443,
            "unit": "ns",
            "range": "± 2.9310037873756185"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 298.61920229593915,
            "unit": "ns",
            "range": "± 2.087712946361012"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 297.1560856614794,
            "unit": "ns",
            "range": "± 2.147632829827631"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f919693b8097346683e9235ce215728c9a92004a",
          "message": "bugfix: false positive on expressions containing Count",
          "timestamp": "2024-09-13T13:23:48Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/384/commits/f919693b8097346683e9235ce215728c9a92004a"
        },
        "date": 1728325304449,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 324.60937721388683,
            "unit": "ns",
            "range": "± 2.3959797554365374"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 305.8303343568529,
            "unit": "ns",
            "range": "± 1.3448699881521704"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 315.58696934155057,
            "unit": "ns",
            "range": "± 1.2377251193378658"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 325.1296007792155,
            "unit": "ns",
            "range": "± 1.7479741965150781"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "52d37954352d24d081c119a860a454d1bdbd4a00",
          "message": "bugfix: false positive on expressions containing Count",
          "timestamp": "2024-09-13T13:23:48Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/384/commits/52d37954352d24d081c119a860a454d1bdbd4a00"
        },
        "date": 1728325658121,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 317.774291242872,
            "unit": "ns",
            "range": "± 1.4860519854023957"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 326.55729029728815,
            "unit": "ns",
            "range": "± 1.8266611249773044"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 302.6547232627869,
            "unit": "ns",
            "range": "± 2.265184780038199"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 322.39797519048057,
            "unit": "ns",
            "range": "± 4.172067311000747"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "8b07915a3e2e34bd4ed6605f3678a2951f9bba08",
          "message": "bugfix: false positive on expressions containing Count",
          "timestamp": "2024-09-13T13:23:48Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/384/commits/8b07915a3e2e34bd4ed6605f3678a2951f9bba08"
        },
        "date": 1728329849647,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 309.8246798174722,
            "unit": "ns",
            "range": "± 2.22909415801018"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 321.0840124402727,
            "unit": "ns",
            "range": "± 1.5591101652523007"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 315.96801859991893,
            "unit": "ns",
            "range": "± 1.1187110461016585"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 311.6992052885202,
            "unit": "ns",
            "range": "± 1.0454486741223392"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "50491484f9ccb6cd2a5e24bd45986a8663ef4b8f",
          "message": "bugfix: false positive on expressions containing Count",
          "timestamp": "2024-09-13T13:23:48Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/384/commits/50491484f9ccb6cd2a5e24bd45986a8663ef4b8f"
        },
        "date": 1728330538116,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 308.46258223973786,
            "unit": "ns",
            "range": "± 2.191135067216301"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 307.9103756348292,
            "unit": "ns",
            "range": "± 0.5183121182938982"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 304.17420794169107,
            "unit": "ns",
            "range": "± 2.963935570478009"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 310.41384312084745,
            "unit": "ns",
            "range": "± 0.6930115494992608"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "7cb5a7edae9037257302ec8ae93b8f402d2965b1",
          "message": "feat: improve TryGetFirstDescendent logic",
          "timestamp": "2024-10-07T19:51:30Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/386/commits/7cb5a7edae9037257302ec8ae93b8f402d2965b1"
        },
        "date": 1728331642742,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 318.7329721110208,
            "unit": "ns",
            "range": "± 2.1207445290035634"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 331.45058029038563,
            "unit": "ns",
            "range": "± 1.3193412641934532"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 309.93950864246915,
            "unit": "ns",
            "range": "± 1.3767827364594833"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 310.4489955266317,
            "unit": "ns",
            "range": "± 2.2668995415695172"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "0c08231edf74f833a4d8b7f500fe54572f48f519",
          "message": "feat: improve TryGetFirstDescendent logic",
          "timestamp": "2024-10-07T19:51:30Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/386/commits/0c08231edf74f833a4d8b7f500fe54572f48f519"
        },
        "date": 1728331817804,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 313.53819326559704,
            "unit": "ns",
            "range": "± 0.6631787975539608"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 309.5486183166504,
            "unit": "ns",
            "range": "± 1.1811068270120817"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 314.58681813875836,
            "unit": "ns",
            "range": "± 1.421737052011248"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 316.34919035434723,
            "unit": "ns",
            "range": "± 0.6438864056392343"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ef0096bf90fe0b9b57ce34470f424c3e3302aa22",
          "message": "feat: improve TryGetFirstDescendent logic",
          "timestamp": "2024-10-07T19:51:30Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/386/commits/ef0096bf90fe0b9b57ce34470f424c3e3302aa22"
        },
        "date": 1728332038264,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 312.8928855565878,
            "unit": "ns",
            "range": "± 2.6765255681474573"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 311.7126340548197,
            "unit": "ns",
            "range": "± 2.748778137822225"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 303.7007057030996,
            "unit": "ns",
            "range": "± 1.351673772451986"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 315.35224237442014,
            "unit": "ns",
            "range": "± 2.9840874865555143"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "98c80f9796833c69e63fa1c14aba185d0bd9cd6d",
          "message": "feat: improve TryGetFirstDescendent logic",
          "timestamp": "2024-10-07T20:35:29Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/386/commits/98c80f9796833c69e63fa1c14aba185d0bd9cd6d"
        },
        "date": 1728367638918,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 322.04203712940216,
            "unit": "ns",
            "range": "± 0.8359149748806567"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 313.3000731127603,
            "unit": "ns",
            "range": "± 1.1008379205981067"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 318.0691872596741,
            "unit": "ns",
            "range": "± 2.3705040548409158"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 335.02421832084656,
            "unit": "ns",
            "range": "± 2.601788189212062"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "972a163dad5033c83dd3697625c25ccfcc240409",
          "message": "feature: analyzer release tracking",
          "timestamp": "2024-10-07T20:35:29Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/388/commits/972a163dad5033c83dd3697625c25ccfcc240409"
        },
        "date": 1728385807134,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 304.7271988732474,
            "unit": "ns",
            "range": "± 1.8660372941475558"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 309.9754153765165,
            "unit": "ns",
            "range": "± 1.8556855023403287"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 338.8487372080485,
            "unit": "ns",
            "range": "± 2.693790429199792"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 322.5648984114329,
            "unit": "ns",
            "range": "± 1.8849862933471788"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ce58ed44d3c4769069f7d0cd14efc5ea07891f59",
          "message": "feature: analyzer release tracking",
          "timestamp": "2024-10-07T20:35:29Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/388/commits/ce58ed44d3c4769069f7d0cd14efc5ea07891f59"
        },
        "date": 1728453966672,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 325.29658073645373,
            "unit": "ns",
            "range": "± 2.039913174380772"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 306.8028997693743,
            "unit": "ns",
            "range": "± 1.051139964286528"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 308.1817703587668,
            "unit": "ns",
            "range": "± 0.8535485337231973"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 315.6004386583964,
            "unit": "ns",
            "range": "± 1.464547842588191"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "b8916d3da8c46010f1023a39c10b26e63247e4d2",
          "message": "bugfix: improve CollectionShouldHaveElementAt_IndexerShouldBe detection",
          "timestamp": "2024-10-21T05:38:46Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/390/commits/b8916d3da8c46010f1023a39c10b26e63247e4d2"
        },
        "date": 1729491109080,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 309.8924091180166,
            "unit": "ns",
            "range": "± 1.3235539549070128"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 337.8584476153056,
            "unit": "ns",
            "range": "± 1.981965411584253"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 317.70028721491497,
            "unit": "ns",
            "range": "± 2.876681872675215"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 314.2093394824437,
            "unit": "ns",
            "range": "± 1.866531044120817"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "6838f803e74669f5dc14370715a147e99e1c35e2",
          "message": "chore: cleanup FluentAssertionsAnalyzer.cs",
          "timestamp": "2024-10-21T06:15:31Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/391/commits/6838f803e74669f5dc14370715a147e99e1c35e2"
        },
        "date": 1729492942008,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 317.54988970075334,
            "unit": "ns",
            "range": "± 2.419320593839276"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 303.73020567212785,
            "unit": "ns",
            "range": "± 1.7122798340669336"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 312.57750124931334,
            "unit": "ns",
            "range": "± 2.328634202814098"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 321.12243096033734,
            "unit": "ns",
            "range": "± 0.6311301789214872"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "611cf405f043b1cdc4a804ced38a0d635890e916",
          "message": "bugfix: improve CollectionShouldHaveCountGreaterOrEqualTo_CountShouldBeGreaterOrEqualTo detection",
          "timestamp": "2024-10-21T06:44:25Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/392/commits/611cf405f043b1cdc4a804ced38a0d635890e916"
        },
        "date": 1729498288941,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 322.7602062906538,
            "unit": "ns",
            "range": "± 3.440792965095073"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 315.5824001948039,
            "unit": "ns",
            "range": "± 2.845289666504524"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 307.5817464828491,
            "unit": "ns",
            "range": "± 1.6907676947816133"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 329.309256696701,
            "unit": "ns",
            "range": "± 2.182804518340254"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "445c91b08ae09c114d4a12a4436a0ad94fad2a80",
          "message": "bugfix: improve CollectionShouldNotHaveSameCount_CountShouldNotBeOtherCollectionCount detection",
          "timestamp": "2024-10-21T08:17:18Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/393/commits/445c91b08ae09c114d4a12a4436a0ad94fad2a80"
        },
        "date": 1729499162789,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 310.8722637494405,
            "unit": "ns",
            "range": "± 1.425223575657942"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 305.43370551329394,
            "unit": "ns",
            "range": "± 0.78036953679931"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 309.06142374674477,
            "unit": "ns",
            "range": "± 2.339304411902188"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 316.12667659612805,
            "unit": "ns",
            "range": "± 0.585327661826674"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "8fb8e8be46fa666c4f1c43c21f7ae6fe1ee8b4f1",
          "message": "bugfix: improve CollectionShouldNotHaveSameCount_CountShouldNotBeOtherCollectionCount detection",
          "timestamp": "2024-10-21T08:17:18Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/393/commits/8fb8e8be46fa666c4f1c43c21f7ae6fe1ee8b4f1"
        },
        "date": 1729499760141,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 316.1001569884164,
            "unit": "ns",
            "range": "± 2.2300954831371813"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 325.1714008967082,
            "unit": "ns",
            "range": "± 2.145235915133411"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 317.89171104431153,
            "unit": "ns",
            "range": "± 3.2474689244669626"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 319.193721930186,
            "unit": "ns",
            "range": "± 2.825437463535815"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ba531fb3aae6be4fce6d953e51735d7e47fb7428",
          "message": "bugfix: improve CollectionShouldHaveCountGreaterThan_CountShouldBeGreaterThan detection",
          "timestamp": "2024-10-21T08:39:51Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/394/commits/ba531fb3aae6be4fce6d953e51735d7e47fb7428"
        },
        "date": 1729588119884,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 320.43742547716414,
            "unit": "ns",
            "range": "± 2.591461187719184"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 309.96182012557983,
            "unit": "ns",
            "range": "± 2.6556892260674925"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 300.4943506717682,
            "unit": "ns",
            "range": "± 3.2237131883554055"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 321.0270501886095,
            "unit": "ns",
            "range": "± 1.972716708168647"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "f66d37ef0a0599ca654f22d37750c9cdb86adc08",
          "message": "bugfix: improve CollectionShouldHaveCountLessOrEqualTo_CountShouldBeLessOrEqualTo & NumericShouldBeApproximately_MathAbsShouldBeLessOrEqualTo detection",
          "timestamp": "2024-10-22T09:11:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/395/commits/f66d37ef0a0599ca654f22d37750c9cdb86adc08"
        },
        "date": 1729588900132,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 310.77457666397095,
            "unit": "ns",
            "range": "± 3.3293316542707774"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 313.77077163968767,
            "unit": "ns",
            "range": "± 2.4087695760171544"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 313.92111627260846,
            "unit": "ns",
            "range": "± 2.780757554407022"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 317.4523732026418,
            "unit": "ns",
            "range": "± 2.2388975902402533"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "fc4eef147ad891f1c7e225edaa6e3600e7465200",
          "message": "docs: fluent assertions string assertions",
          "timestamp": "2024-10-22T09:11:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/396/commits/fc4eef147ad891f1c7e225edaa6e3600e7465200"
        },
        "date": 1729630652017,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 316.8147701876504,
            "unit": "ns",
            "range": "± 2.15450641472094"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 303.84641684804643,
            "unit": "ns",
            "range": "± 3.1997240680332206"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 313.7345810277121,
            "unit": "ns",
            "range": "± 2.0518732696538495"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 314.63272622426354,
            "unit": "ns",
            "range": "± 1.9647409180835664"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "a06160ac6a7ba5ca051f4a44a73c50e1bfa0c0c4",
          "message": "docs: fluent assertions string assertions",
          "timestamp": "2024-10-22T09:11:58Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/396/commits/a06160ac6a7ba5ca051f4a44a73c50e1bfa0c0c4"
        },
        "date": 1729663288617,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 307.3464386803763,
            "unit": "ns",
            "range": "± 1.9264903442756356"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 303.18015033858165,
            "unit": "ns",
            "range": "± 1.5876250382527863"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 303.86806241671246,
            "unit": "ns",
            "range": "± 1.048138244600966"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 321.63314679463707,
            "unit": "ns",
            "range": "± 2.6970273561482156"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "8d9dc36b60082f74225ca3a022ae874c1438a999",
          "message": "chore: remove nunit analyzers",
          "timestamp": "2024-10-23T06:06:20Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/397/commits/8d9dc36b60082f74225ca3a022ae874c1438a999"
        },
        "date": 1729664430264,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 306.6159415245056,
            "unit": "ns",
            "range": "± 1.4870272707060195"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 298.49677569525585,
            "unit": "ns",
            "range": "± 0.9046101108727982"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 313.26818006833395,
            "unit": "ns",
            "range": "± 1.8869477427847914"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 321.17030423028126,
            "unit": "ns",
            "range": "± 2.0631149299862632"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "ebc959ef0084056497f2797d40cbff42c4690ee4",
          "message": "bugfix: improve CollectionShouldHaveCountLessThan_CountShouldBeLessThan detection",
          "timestamp": "2024-10-23T07:03:06Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/398/commits/ebc959ef0084056497f2797d40cbff42c4690ee4"
        },
        "date": 1729788408835,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 314.19929804120744,
            "unit": "ns",
            "range": "± 1.110578151291477"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 321.51502216657,
            "unit": "ns",
            "range": "± 2.136154962321727"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 338.2949253490993,
            "unit": "ns",
            "range": "± 0.36131717310677713"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 316.80411111513774,
            "unit": "ns",
            "range": "± 0.6308372495293422"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "committer": {
            "name": "fluentassertions",
            "username": "fluentassertions"
          },
          "id": "2fb0f6a7428fe9088f0237e93be4810ffde01b94",
          "message": "chore: use current year in copyright",
          "timestamp": "2024-10-24T16:48:11Z",
          "url": "https://github.com/fluentassertions/fluentassertions.analyzers/pull/399/commits/2fb0f6a7428fe9088f0237e93be4810ffde01b94"
        },
        "date": 1732438037772,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 318.91924198468524,
            "unit": "ns",
            "range": "± 1.966213632953889"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 320.42811415990195,
            "unit": "ns",
            "range": "± 3.4818461677687433"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 311.7467698574066,
            "unit": "ns",
            "range": "± 1.4045800486702524"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 321.25339449246724,
            "unit": "ns",
            "range": "± 1.8726947426929066"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "committer": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "id": "c63e072f2e63a02806948f5600d196f8873fd630",
          "message": "Rename to AwesomeAssertions (#11)",
          "timestamp": "2025-05-08T09:00:27Z",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/pull/13/commits/c63e072f2e63a02806948f5600d196f8873fd630"
        },
        "date": 1748010294301,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.5765773455302,
            "unit": "ns",
            "range": "± 0.8720023702354215"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 283.8025732676188,
            "unit": "ns",
            "range": "± 2.3595566453118404"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 265.13127756118774,
            "unit": "ns",
            "range": "± 1.2591121809188817"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 632.2270585468838,
            "unit": "ns",
            "range": "± 1.417877894224369"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "committer": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "id": "f421771e541db267f5c66989ecf153aa834d98b9",
          "message": "Rename to AwesomeAssertions (#11)",
          "timestamp": "2025-05-08T09:00:27Z",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/pull/13/commits/f421771e541db267f5c66989ecf153aa834d98b9"
        },
        "date": 1748012455103,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 265.070809841156,
            "unit": "ns",
            "range": "± 2.448289918888183"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 274.9194178581238,
            "unit": "ns",
            "range": "± 0.9381555391581451"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 255.1630571255317,
            "unit": "ns",
            "range": "± 0.4607240810710989"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 607.4718771298726,
            "unit": "ns",
            "range": "± 4.750027052094116"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "committer": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "id": "f421771e541db267f5c66989ecf153aa834d98b9",
          "message": "Rename to AwesomeAssertions (#11)",
          "timestamp": "2025-05-08T09:00:27Z",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/pull/13/commits/f421771e541db267f5c66989ecf153aa834d98b9"
        },
        "date": 1748014246167,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.2944862108964,
            "unit": "ns",
            "range": "± 2.907586412191633"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 273.71065746943157,
            "unit": "ns",
            "range": "± 0.5184906965543551"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.22768750557532,
            "unit": "ns",
            "range": "± 0.315375736017755"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 600.5694454738071,
            "unit": "ns",
            "range": "± 1.3746532954598376"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "committer": {
            "name": "AwesomeAssertions",
            "username": "AwesomeAssertions"
          },
          "id": "ebb09c3d7806a3c17755955a6ae97cdd898176c2",
          "message": "Rename to AwesomeAssertions (#11)",
          "timestamp": "2025-05-08T09:00:27Z",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/pull/13/commits/ebb09c3d7806a3c17755955a6ae97cdd898176c2"
        },
        "date": 1748018386335,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 283.25063996315004,
            "unit": "ns",
            "range": "± 4.575486752999736"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 207.44952353409357,
            "unit": "ns",
            "range": "± 6.824574491345213"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 267.50130231039867,
            "unit": "ns",
            "range": "± 4.5884465834711365"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 193.57396632830302,
            "unit": "ns",
            "range": "± 1.8685083263596456"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "distinct": true,
          "id": "8c6cfcd29c5bb5ab4810366ec036c84026e5c484",
          "message": "Fix benchmark workflow",
          "timestamp": "2025-05-26T07:47:04+02:00",
          "tree_id": "740e6aab39269dbdb7d9e41ad7bdfe9c5bf9e845",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/8c6cfcd29c5bb5ab4810366ec036c84026e5c484"
        },
        "date": 1748238516804,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.7792814671993,
            "unit": "ns",
            "range": "± 4.877697890177582"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 288.23778708775836,
            "unit": "ns",
            "range": "± 2.799979235815796"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e6ff82dc259e29b3f3654b2a0ef0d0889b2bb8f9",
          "message": "Update AwesomeAssertions reference to 9.0.0 (#15)",
          "timestamp": "2025-05-26T21:05:24+02:00",
          "tree_id": "e70393bb1be1dcf626fe02952706b15fd2909bb0",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e6ff82dc259e29b3f3654b2a0ef0d0889b2bb8f9"
        },
        "date": 1748286409913,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.3352563197796,
            "unit": "ns",
            "range": "± 1.598971325210986"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.3954886289743,
            "unit": "ns",
            "range": "± 1.125095201622419"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee5cd9a36e97bc9dd566661d5d7fd2ff1ed7742f",
          "message": "chore: Configure Renovate (#5)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-02T13:43:56+03:00",
          "tree_id": "10ade33db424325ad4c2fd3eedbc5ea4ce671083",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/ee5cd9a36e97bc9dd566661d5d7fd2ff1ed7742f"
        },
        "date": 1748861120184,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 272.935138463974,
            "unit": "ns",
            "range": "± 2.378635958359828"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.03884971936543,
            "unit": "ns",
            "range": "± 3.955386006476868"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10294ced36734797a2ffe897f041cf32f39830e6",
          "message": "chore(deps): update dependency coverlet.msbuild to 6.0.4 (#17)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-03T07:25:08+02:00",
          "tree_id": "05c9296a09b866c4683cbb059d12280468e4395d",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/10294ced36734797a2ffe897f041cf32f39830e6"
        },
        "date": 1748928387558,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.92110422679355,
            "unit": "ns",
            "range": "± 2.5336845931376186"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.76134862218584,
            "unit": "ns",
            "range": "± 2.142962505783169"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "78948fc3313e13b5ac353dbbce465873750e9120",
          "message": "chore(deps): update dependency coverlet.collector to 6.0.4 (#16)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-03T11:38:34+02:00",
          "tree_id": "91200ef567ff113ea7974dbd7740708d3079fffa",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/78948fc3313e13b5ac353dbbce465873750e9120"
        },
        "date": 1748943594512,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.6377504553114,
            "unit": "ns",
            "range": "± 1.0281412640072418"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.77745925463165,
            "unit": "ns",
            "range": "± 0.530845359134329"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "385735930556769d7592b4d3f7282c30c4fbdd8c",
          "message": "chore(deps): update xunit-dotnet monorepo to 2.9.3 (#19)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-03T11:38:51+02:00",
          "tree_id": "325c935578ebd330210836b700363dd0d5f342e9",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/385735930556769d7592b4d3f7282c30c4fbdd8c"
        },
        "date": 1748943606018,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.4180357796805,
            "unit": "ns",
            "range": "± 0.838923725415658"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 252.24789865200336,
            "unit": "ns",
            "range": "± 0.6301568742740711"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c8366f47e1581952f069902bb703ea8f144881b",
          "message": "chore(deps): update benchmark-action/github-action-benchmark action to v1.20.4 (#20)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-03T11:39:24+02:00",
          "tree_id": "8b001a70104cf75eb18b4629757de843a1953e67",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/0c8366f47e1581952f069902bb703ea8f144881b"
        },
        "date": 1748943838155,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.65164462157657,
            "unit": "ns",
            "range": "± 6.842797116035781"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 274.2028488636017,
            "unit": "ns",
            "range": "± 6.696978009552846"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5a9688319d097c9eb98e322d170eb1ddd89aba06",
          "message": "Reduce update frequency (#23)",
          "timestamp": "2025-06-03T13:34:15+03:00",
          "tree_id": "9c14bb299540fd07be784d7cd5af86bee646d89e",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/5a9688319d097c9eb98e322d170eb1ddd89aba06"
        },
        "date": 1748946937540,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.2549573012761,
            "unit": "ns",
            "range": "± 3.4435898730971055"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 270.99733069737755,
            "unit": "ns",
            "range": "± 4.103545443711925"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "660865d143ce83bce2d714d4d6f270f82f9b77df",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 17.14.1 (#22)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-06-27T18:53:26+02:00",
          "tree_id": "4a26caad1583463cc888fd98c218f0fb0343fa57",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/660865d143ce83bce2d714d4d6f270f82f9b77df"
        },
        "date": 1751043284521,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.7001785498399,
            "unit": "ns",
            "range": "± 2.06481674514457"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 272.97681177457173,
            "unit": "ns",
            "range": "± 1.7668677313996808"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a10a9e0c6e90c66d5abebbdae48bb33c9f121b62",
          "message": "chore(deps): update mstest monorepo to 3.9.3 (#26)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-01T14:40:18+02:00",
          "tree_id": "47e463045d9994c0553cee8aac321ebb5aea39f3",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/a10a9e0c6e90c66d5abebbdae48bb33c9f121b62"
        },
        "date": 1751373696613,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 258.73005025727406,
            "unit": "ns",
            "range": "± 2.2148449853193446"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 276.28977103794324,
            "unit": "ns",
            "range": "± 5.588731866115488"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dde87ab37224665cd8fbfd8e1c853ffed24b1c40",
          "message": "chore(deps): update dependency nunit3testadapter to v5 (#28)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-01T14:40:38+02:00",
          "tree_id": "a1f9b087bbb635a5ed10a65b806adeee1201973d",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/dde87ab37224665cd8fbfd8e1c853ffed24b1c40"
        },
        "date": 1751373716971,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 265.1406607287271,
            "unit": "ns",
            "range": "± 2.3087158346801715"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 251.03058930543753,
            "unit": "ns",
            "range": "± 1.5785416607289318"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ba294119c4a7da4f5cf19a253f394175878f115",
          "message": "chore(deps): update dependency xunit.runner.visualstudio to v3 (#29)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-01T14:49:09+02:00",
          "tree_id": "a61b7a2c295a1985e85443235b137f1ea1258e06",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/2ba294119c4a7da4f5cf19a253f394175878f115"
        },
        "date": 1751374232944,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 280.90248505274457,
            "unit": "ns",
            "range": "± 4.283230813888189"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 279.4229331750136,
            "unit": "ns",
            "range": "± 2.163814117205068"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19c530f98337868a6fffb2b7e489d5e28c09f9ae",
          "message": "chore(deps): update dependency microsoft.codeanalysis.analyzers to 3.11.0 (#25)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-01T14:50:22+02:00",
          "tree_id": "18f867e470fe110d7f7bc61674dd61b6e9db0eab",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/19c530f98337868a6fffb2b7e489d5e28c09f9ae"
        },
        "date": 1751374323204,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 272.70423316955566,
            "unit": "ns",
            "range": "± 4.40768879972679"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.63292462031046,
            "unit": "ns",
            "range": "± 2.63859404175158"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "61f65c36060b076b58191b95672a83831410c639",
          "message": "Suppress major version upgrades of nunit and dotnet sdk (#31)",
          "timestamp": "2025-07-01T15:25:28+02:00",
          "tree_id": "58ac08228f63f8a5c41d5a971fbcde89818c347d",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/61f65c36060b076b58191b95672a83831410c639"
        },
        "date": 1751376410663,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.9420936841231,
            "unit": "ns",
            "range": "± 1.3914910702292365"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 259.1631675683535,
            "unit": "ns",
            "range": "± 0.41900943069431673"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d36fe54326b29ffca0e014d47aa5d37f31abea3c",
          "message": "chore(deps): update dependency nunit to 4.3.2 (#33)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-07-01T15:54:04+02:00",
          "tree_id": "19c0ed06e8fc603b7516e8edbd9ad9b82f50a9b1",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/d36fe54326b29ffca0e014d47aa5d37f31abea3c"
        },
        "date": 1751378137735,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 276.97789192199707,
            "unit": "ns",
            "range": "± 1.9235431293335992"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 281.0822970549265,
            "unit": "ns",
            "range": "± 3.4932767418448014"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ba436025c5b0a00318a264e0a93237850efbb17f",
          "message": "chore(deps): update dependency xunit.runner.visualstudio to 3.1.3 (#37)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-01T14:56:26+02:00",
          "tree_id": "6c8ccd715fbbe269c3f3d2f21d091f583c05bfa8",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/ba436025c5b0a00318a264e0a93237850efbb17f"
        },
        "date": 1754053068603,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 265.7511536053249,
            "unit": "ns",
            "range": "± 3.223677731081975"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.66879072189332,
            "unit": "ns",
            "range": "± 1.3851561994594366"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b12db5abff380f4e41f39f3e0a26150b48fde01f",
          "message": "chore(deps): update mstest monorepo to 3.10.0 (#39)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-01T14:56:49+02:00",
          "tree_id": "7069534aa78ad22c257f3fbfd1471376e25b3b03",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/b12db5abff380f4e41f39f3e0a26150b48fde01f"
        },
        "date": 1754053086030,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 257.9882617730361,
            "unit": "ns",
            "range": "± 0.6183524795638583"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.336703811373,
            "unit": "ns",
            "range": "± 0.7835934598579858"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4cf2500020627fc4ca30a87a77eacb4b26d1c858",
          "message": "chore(deps): update dependency awesomeassertions to 9.1.0 (#38)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-08-01T14:56:59+02:00",
          "tree_id": "249c256889f3ef326dc4658d375753291c2faed6",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/4cf2500020627fc4ca30a87a77eacb4b26d1c858"
        },
        "date": 1754053149384,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 254.48668534415108,
            "unit": "ns",
            "range": "± 1.6817110165234648"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 250.52115497222314,
            "unit": "ns",
            "range": "± 0.44824171463497503"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a10857644f073fd1643e3de8a5a601942e4bc6ff",
          "message": "fix: Use | as separator for excluding multiple methods (#40)",
          "timestamp": "2025-08-01T17:05:44+02:00",
          "tree_id": "0f18361b2c5af5655699cf3e7c9b1c40c2cec0e4",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/a10857644f073fd1643e3de8a5a601942e4bc6ff"
        },
        "date": 1754060825134,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.85649312459503,
            "unit": "ns",
            "range": "± 2.5844308029762684"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.5898870786031,
            "unit": "ns",
            "range": "± 2.150403296156152"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6cee07be0d0568a990c3f48702fe270ae4366598",
          "message": "Fix false positive for dictionary int value check (#41)",
          "timestamp": "2025-08-02T15:22:51+02:00",
          "tree_id": "60b46e694edb958e119730b8d098a8525ee07db0",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/6cee07be0d0568a990c3f48702fe270ae4366598"
        },
        "date": 1754141050618,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 266.85558697382606,
            "unit": "ns",
            "range": "± 3.191347558581717"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 279.82808348867627,
            "unit": "ns",
            "range": "± 4.7665273168840905"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94936bff0cc0e4ee066cd103bcc9d4c9b5e343bf",
          "message": "Exclude xunit skip* methods which have no AA equivalent (#42)",
          "timestamp": "2025-08-02T15:23:18+02:00",
          "tree_id": "fd059da3911357f0abc67c9892c61f20eb934fdb",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/94936bff0cc0e4ee066cd103bcc9d4c9b5e343bf"
        },
        "date": 1754141081109,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 259.0039715766907,
            "unit": "ns",
            "range": "± 3.625413093302625"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.49054299990337,
            "unit": "ns",
            "range": "± 1.6027935511731388"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0feee9c9137f68614c484262261d8f516b38deaf",
          "message": "fix: MSTEST0044 replace obsolete DataTestMethod with TestMethod (#43)",
          "timestamp": "2025-08-02T16:59:33+02:00",
          "tree_id": "6a52c3d43466adb939cc54ec9e7c818a8a9e4b21",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/0feee9c9137f68614c484262261d8f516b38deaf"
        },
        "date": 1754146849785,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 297.2175167719523,
            "unit": "ns",
            "range": "± 4.3384923366658015"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 262.740177495139,
            "unit": "ns",
            "range": "± 3.374573783563122"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "67e654096bdd66069da5d34aa6bbeff52acf779b",
          "message": "Fix wrong ElementAt diagnostic if property was accessed (#45)",
          "timestamp": "2025-08-05T13:52:44+02:00",
          "tree_id": "522a318005c7ec58c868b4bfdca64875ac87cfd8",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/67e654096bdd66069da5d34aa6bbeff52acf779b"
        },
        "date": 1754394839205,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.73814135331375,
            "unit": "ns",
            "range": "± 1.841366652721687"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 258.19089983304343,
            "unit": "ns",
            "range": "± 3.7779478838260054"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "712ee760e3c7f38991ae3eba6e561744acefb8be",
          "message": "Add changelog configuration (#47)",
          "timestamp": "2025-08-06T11:02:19+02:00",
          "tree_id": "84d75436b52b008f5748392f5dee2a53b898e65a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/712ee760e3c7f38991ae3eba6e561744acefb8be"
        },
        "date": 1754471019272,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 260.7949069279891,
            "unit": "ns",
            "range": "± 2.0994646231133918"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 273.70329593022666,
            "unit": "ns",
            "range": "± 4.23834594990263"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1af5811c89eb518fa241038b077fabaae17ab0e5",
          "message": "Fix wrong diagnostic message for Where...HaveCount (#50)",
          "timestamp": "2025-08-06T16:31:17+02:00",
          "tree_id": "7f7202e6ea19e950e427d10561e754511f5defbe",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/1af5811c89eb518fa241038b077fabaae17ab0e5"
        },
        "date": 1754490756665,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 281.4277673959732,
            "unit": "ns",
            "range": "± 0.6755486273069693"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.34449578921,
            "unit": "ns",
            "range": "± 1.8988041898029784"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8a07a0f2246b7e596d23761a41064f962d504ce5",
          "message": "Fix wrong ElementAt diagnostic (#49)",
          "timestamp": "2025-08-06T16:31:31+02:00",
          "tree_id": "66f51e48b77cb562d593165950f39e8d20e505a9",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/8a07a0f2246b7e596d23761a41064f962d504ce5"
        },
        "date": 1754490775989,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 273.849406003952,
            "unit": "ns",
            "range": "± 5.5802844964629"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 272.1859540598733,
            "unit": "ns",
            "range": "± 2.335458738193892"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45d0bb128279e5e26a6d3d79c5deb615a69d2edc",
          "message": "Enable coveralls (#58)",
          "timestamp": "2025-08-30T23:18:54+02:00",
          "tree_id": "42f8896a6fc71b2606f4bb2ed96086b7a29f2ff4",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/45d0bb128279e5e26a6d3d79c5deb615a69d2edc"
        },
        "date": 1756588819447,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.5201151004204,
            "unit": "ns",
            "range": "± 1.766461273844518"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 251.36992959181467,
            "unit": "ns",
            "range": "± 1.599913004645787"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30bf1eef1e3ce6ab1d4a0859728cd1579dad4068",
          "message": "chore(deps): update dependency xunit.runner.visualstudio to 3.1.4 (#59)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-01T22:15:01+02:00",
          "tree_id": "95641f4c12e75eb018d2e2b9d4fecfa97527ce27",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/30bf1eef1e3ce6ab1d4a0859728cd1579dad4068"
        },
        "date": 1756757786029,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 271.36425508771623,
            "unit": "ns",
            "range": "± 2.821013908501991"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 267.1311759471893,
            "unit": "ns",
            "range": "± 2.0815259936064985"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "288f2c4be67cc9b9075154d0b4a0347def1d8877",
          "message": "chore(deps): update mstest monorepo to 3.10.3 (#60)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-01T22:15:13+02:00",
          "tree_id": "aedfe35bd00d98e6262358f1e2bbb645f2a60e57",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/288f2c4be67cc9b9075154d0b4a0347def1d8877"
        },
        "date": 1756757790415,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.2206709935115,
            "unit": "ns",
            "range": "± 1.5238294556083896"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.4720079898834,
            "unit": "ns",
            "range": "± 2.72624165986877"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27a0689ebf005f421d2ed8f18ca63d2634468ce1",
          "message": "chore(deps): update dependency nunit3testadapter to 5.1.0 (#62)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-01T22:27:28+02:00",
          "tree_id": "b6304f1b3d1330bc5edf7958f12fd1901375a39d",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/27a0689ebf005f421d2ed8f18ca63d2634468ce1"
        },
        "date": 1756758532094,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 263.012828707695,
            "unit": "ns",
            "range": "± 3.319463549393106"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 280.299234356199,
            "unit": "ns",
            "range": "± 0.8913583343542925"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "051ae44abe53b5009b2e22cfcd0909ae82cf2b09",
          "message": "chore(deps): update dependency nunit to 4.4.0 (#61)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-09-01T22:30:32+02:00",
          "tree_id": "6c423ffc8d0b61e50cb919f739fceaa5cf96a9d5",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/051ae44abe53b5009b2e22cfcd0909ae82cf2b09"
        },
        "date": 1756758712384,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 255.8847928728376,
            "unit": "ns",
            "range": "± 1.6702306381011711"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 253.5475114754268,
            "unit": "ns",
            "range": "± 0.5347651402072966"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "484ccaa573fc2e2e1cc332f1dd82a78206408238",
          "message": "Suggest ElementAt only if type implements IList or IReadOnlyList (#63)",
          "timestamp": "2025-09-18T13:44:07+02:00",
          "tree_id": "3de3a311ab4f5e704248806791dafdddae15991a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/484ccaa573fc2e2e1cc332f1dd82a78206408238"
        },
        "date": 1758195926236,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 269.30043527058194,
            "unit": "ns",
            "range": "± 1.6059471180912126"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 267.24293820063275,
            "unit": "ns",
            "range": "± 2.0342133719762856"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf42cc2cc4e020ea156f7c9d7987ff863a3f4593",
          "message": "Allow using AssertInconclusiveException (#65)",
          "timestamp": "2025-09-23T22:46:44+02:00",
          "tree_id": "6c4f44e575a885c9676f419bb0bbbce009018702",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/bf42cc2cc4e020ea156f7c9d7987ff863a3f4593"
        },
        "date": 1758660487006,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 256.15487278424774,
            "unit": "ns",
            "range": "± 2.3077540464453934"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.55860005106246,
            "unit": "ns",
            "range": "± 2.7638792907650576"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2abf0c00e22f7db0df3eb0be9046d43029343c6",
          "message": "Fix ElementAt suggestion with field reference (#68)\n\n* Fix ElementAt suggestion with field reference\n* Fix copy and paste error in NumericTests",
          "timestamp": "2025-09-29T10:19:55+02:00",
          "tree_id": "87096fa9f00ebbadb89478d7e3df2fbbd9c76111",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/f2abf0c00e22f7db0df3eb0be9046d43029343c6"
        },
        "date": 1759134079110,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.8467375210353,
            "unit": "ns",
            "range": "± 2.579577030203492"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 264.8624675432841,
            "unit": "ns",
            "range": "± 2.447460286251801"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e081c7304293c3d34161a9baa7d572749ec0d2cf",
          "message": "chore(deps): update dependency xunit.runner.visualstudio to 3.1.5 (#70)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-02T06:48:51+02:00",
          "tree_id": "c4a4689cf18aee4cf68e18dd98258444ad3c0337",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e081c7304293c3d34161a9baa7d572749ec0d2cf"
        },
        "date": 1759380611616,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 268.8312149524689,
            "unit": "ns",
            "range": "± 2.0931851144030937"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 282.87952454884845,
            "unit": "ns",
            "range": "± 3.0358384146766535"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "14bfdef6e57e3a43e95230ce278beed526e36af2",
          "message": "chore(deps): update benchmark-action/github-action-benchmark action to v1.20.7 (#69)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-10-02T06:49:09+02:00",
          "tree_id": "a423c6e9b33c7719bc38922fede4945a172a7334",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/14bfdef6e57e3a43e95230ce278beed526e36af2"
        },
        "date": 1759380634925,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 272.4314752987453,
            "unit": "ns",
            "range": "± 4.024582643494647"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 266.61007278760275,
            "unit": "ns",
            "range": "± 1.4242967302081377"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "10e62a5fc1413d202248a45cea7746a13371eb16",
          "message": "Fix codefix for array length 0 or 1 (#73)",
          "timestamp": "2025-10-11T19:55:10+02:00",
          "tree_id": "2ca1fa789f90aa4956a5d08c7924401884a384f7",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/10e62a5fc1413d202248a45cea7746a13371eb16"
        },
        "date": 1760205388031,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.88039531026567,
            "unit": "ns",
            "range": "± 1.418894234925612"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 260.86630296707153,
            "unit": "ns",
            "range": "± 1.1203851682196995"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03b46fae496fb93e3dc605fa164fb053e04d637b",
          "message": "Do not suggest [Not]Contains if method parameter type differs from collection type argument (#75)",
          "timestamp": "2025-10-13T13:39:29+02:00",
          "tree_id": "458f3c9ec4f5425dd26c890600ec7d9ad9a74edb",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/03b46fae496fb93e3dc605fa164fb053e04d637b"
        },
        "date": 1760355660395,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.51299109913055,
            "unit": "ns",
            "range": "± 6.218380415451447"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 273.8265524412456,
            "unit": "ns",
            "range": "± 6.100480203358148"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ccbf43ad3a6ca7cfd5fd4c63f4e68630a5ad2a4",
          "message": "chore(deps): update dependency awesomeassertions to 9.3.0 (#78)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-01T07:06:25+01:00",
          "tree_id": "bb4264792b5647a97372621f2d18b4e9fa7039b0",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/6ccbf43ad3a6ca7cfd5fd4c63f4e68630a5ad2a4"
        },
        "date": 1761977329172,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 267.1993243144109,
            "unit": "ns",
            "range": "± 3.451046187427173"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 268.58564812342325,
            "unit": "ns",
            "range": "± 1.6942997877259172"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "71c24117ec3310b0a56341956c25c81ff0a99a60",
          "message": "chore(deps): update dependency nunit3testadapter to 5.2.0 (#80)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-01T07:16:10+01:00",
          "tree_id": "0a2fcc2735b50609dc1a938f0bfa0d963131b567",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/71c24117ec3310b0a56341956c25c81ff0a99a60"
        },
        "date": 1761977844942,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 261.07488819758095,
            "unit": "ns",
            "range": "± 2.60776150637688"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 261.75089219411217,
            "unit": "ns",
            "range": "± 2.8731568006474704"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5febb33024d740735d84ae1ed3562467577afb59",
          "message": "chore(deps): update mstest monorepo to 3.11.0 (#81)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-01T07:15:58+01:00",
          "tree_id": "606155b7238df0e8da79fbb784780a9a6c9c1f6b",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/5febb33024d740735d84ae1ed3562467577afb59"
        },
        "date": 1761977847841,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 262.9610164006551,
            "unit": "ns",
            "range": "± 1.8671532609321628"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 257.1155282974243,
            "unit": "ns",
            "range": "± 1.3802919572152639"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7ed22545e17ae1cdd1e01c375d5cf19258bbae47",
          "message": "Fix benchmark dependencies (#86)\n\n* Benchmarkdotnet requires a recent version of Microsoft.CodeAnalysis.Workspace, but the analyzer itself must be kept at the lowest possible version",
          "timestamp": "2025-11-01T14:27:37+01:00",
          "tree_id": "8923b531032700ceb79ab0936d267e98898afb81",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/7ed22545e17ae1cdd1e01c375d5cf19258bbae47"
        },
        "date": 1762003741203,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 303.76573185920716,
            "unit": "ns",
            "range": "± 2.857719496294978"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 294.6607943693797,
            "unit": "ns",
            "range": "± 2.285175234574074"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b6b7808f7f969a2eba3c6e7eb7bc0913257add2f",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to v18 (#84)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-11-01T14:33:11+01:00",
          "tree_id": "7734a93a3ec97641b0a3c1df3c3e27172e02b4f0",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/b6b7808f7f969a2eba3c6e7eb7bc0913257add2f"
        },
        "date": 1762004080082,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 321.33596542903354,
            "unit": "ns",
            "range": "± 1.9884506357251315"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 316.7575835386912,
            "unit": "ns",
            "range": "± 3.8769225694568457"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "56953cc0f8bcef1719007c0bc5b7be6600b37f62",
          "message": "Do not report for NUnit exception which don't fail a test (#90)",
          "timestamp": "2025-11-02T13:50:13+01:00",
          "tree_id": "1d3904ba085da0d35d2e7dd0ca59d13043706f6b",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/56953cc0f8bcef1719007c0bc5b7be6600b37f62"
        },
        "date": 1762087902135,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 310.73815286159515,
            "unit": "ns",
            "range": "± 1.0506716545622223"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 310.34685428325946,
            "unit": "ns",
            "range": "± 1.8617997321503506"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ba6167ec654f6d80d54962c672f2cf0ebd40122",
          "message": "chore(deps): update dependency benchmarkdotnet to 0.15.8 (#94)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-01T16:01:48+01:00",
          "tree_id": "41602e84db598ebf35578a3604008f460022bd19",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/1ba6167ec654f6d80d54962c672f2cf0ebd40122"
        },
        "date": 1764601393645,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 289.376926110341,
            "unit": "ns",
            "range": "± 1.252121051548365"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 295.05824862207686,
            "unit": "ns",
            "range": "± 0.3153357666449933"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "969af6388b0dcd91066767c69e229cab26299b38",
          "message": "chore(deps): update coverallsapp/github-action digest to 5cbfd81 (#93)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-16T10:52:53+01:00",
          "tree_id": "a05936533d59559682822731bfd38b3d7a7b9ac6",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/969af6388b0dcd91066767c69e229cab26299b38"
        },
        "date": 1765878856043,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 305.4412722905477,
            "unit": "ns",
            "range": "± 2.380757794648666"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 298.5232764390799,
            "unit": "ns",
            "range": "± 1.010562050527591"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45ffc441572c03925c3852fa7d1ec14841ccc77e",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.0.1 (#95)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-16T10:53:11+01:00",
          "tree_id": "b772cd0b4d782c25c671acb96ee2358072b04f70",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/45ffc441572c03925c3852fa7d1ec14841ccc77e"
        },
        "date": 1765878875718,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 313.66506452560424,
            "unit": "ns",
            "range": "± 4.294985738072476"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 301.7937171459198,
            "unit": "ns",
            "range": "± 1.7965266159896232"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "620a80a1b9b44c64f89229f9a94091002ea19d93",
          "message": "chore(deps): update mstest monorepo to 3.11.1 (#96)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2025-12-16T10:53:33+01:00",
          "tree_id": "7f85b9f83a61ce73df816cd4c8e35904039ffe92",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/620a80a1b9b44c64f89229f9a94091002ea19d93"
        },
        "date": 1765878906212,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 310.5263200600942,
            "unit": "ns",
            "range": "± 4.017691661742963"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 305.1497115407671,
            "unit": "ns",
            "range": "± 5.018593875161438"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "47c750138b842560e7655cd89b0043a04af02f8f",
          "message": "chore(deps): update actions/checkout action to v6 (#97)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-01-13T09:27:47+01:00",
          "tree_id": "ec8f7fbedb539223c5da45299bd1abd16efcdc3d",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/47c750138b842560e7655cd89b0043a04af02f8f"
        },
        "date": 1768292950775,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 312.93191320755903,
            "unit": "ns",
            "range": "± 6.018625489875296"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 316.3988852818807,
            "unit": "ns",
            "range": "± 3.2191561657950776"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51b0c754b46018bc09d6bfb7d01a83b9ddb87ae3",
          "message": "chore(deps): update dependency microsoft.codeanalysis.csharp.analyzer.testing to 1.1.3 (#99)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-06T07:47:54+01:00",
          "tree_id": "8c8434e5e0f36034764b4ac87049475a1627e50b",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/51b0c754b46018bc09d6bfb7d01a83b9ddb87ae3"
        },
        "date": 1770360565106,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 318.3457987467448,
            "unit": "ns",
            "range": "± 5.352909530719261"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 314.35425652776445,
            "unit": "ns",
            "range": "± 3.0780204458031193"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c55db73539c289c5bd03a9d1dee37452b40ed29a",
          "message": "chore(deps): update dependency microsoft.codeanalysis.csharp.codefix.testing to 1.1.3 (#100)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-02-09T07:32:13+01:00",
          "tree_id": "cd868a0e5b780b48cc8cf0ec84ec301e2b9d4842",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/c55db73539c289c5bd03a9d1dee37452b40ed29a"
        },
        "date": 1770618814551,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 299.3272916170267,
            "unit": "ns",
            "range": "± 1.1465911897125491"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 292.22719029017856,
            "unit": "ns",
            "range": "± 0.6613483639918922"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51e99556c576f274933c4f0863821bba5f3fbc74",
          "message": "chore(deps): update dependency coverlet.collector to v8 (#104)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-01T10:51:49+01:00",
          "tree_id": "c3f352c51cef7fc33224d5d312296e25b93e5310",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/51e99556c576f274933c4f0863821bba5f3fbc74"
        },
        "date": 1772358794875,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 303.57679210390364,
            "unit": "ns",
            "range": "± 3.554754276887075"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 324.7169026533763,
            "unit": "ns",
            "range": "± 4.181651737017608"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "35d288415dc4ce68d67ec499ae7632e6aa6985a5",
          "message": "chore(deps): update dependency awesomeassertions to 9.4.0 (#101)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-01T10:52:27+01:00",
          "tree_id": "f80f54e096b8cbde879b3dc43965aaf0e46bc8c4",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/35d288415dc4ce68d67ec499ae7632e6aa6985a5"
        },
        "date": 1772358876064,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 309.66167867978413,
            "unit": "ns",
            "range": "± 2.896650430233003"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 301.1631121976035,
            "unit": "ns",
            "range": "± 1.5178000751063094"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5276849d4fe887bda8e432aaebee19c37b1adced",
          "message": "chore(deps): update dependency nunit to 4.5.0 (#103)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-01T10:52:51+01:00",
          "tree_id": "efcb7649382e594a8885d277ee1201f9e92bb25a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/5276849d4fe887bda8e432aaebee19c37b1adced"
        },
        "date": 1772358879358,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 329.00531560579935,
            "unit": "ns",
            "range": "± 3.365631261634704"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 310.5531977653503,
            "unit": "ns",
            "range": "± 3.2542441501009085"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bf7f74ea5b3d90ea9e07e54a178460b972a6e53",
          "message": "chore(deps): update dependency coverlet.msbuild to v8 (#105)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-01T10:59:10+01:00",
          "tree_id": "8784fbd2ee3a72f51b53e5fc1d0e8af52ba2a25d",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/7bf7f74ea5b3d90ea9e07e54a178460b972a6e53"
        },
        "date": 1772359240416,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 306.0046483039856,
            "unit": "ns",
            "range": "± 3.22517732856943"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 295.31998576436723,
            "unit": "ns",
            "range": "± 4.044815574415567"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "953d7c692e34312296c193a2912b59d0933c1e7b",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.3.0 (#102)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-01T11:43:48+01:00",
          "tree_id": "d1aa876d911fcb287d91732ab0be6f9cea5454a7",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/953d7c692e34312296c193a2912b59d0933c1e7b"
        },
        "date": 1772361911076,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 316.86196570396424,
            "unit": "ns",
            "range": "± 3.273183711769833"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 290.8276112476985,
            "unit": "ns",
            "range": "± 2.5701920532904814"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a4b69cbfdee1c7d79efbd31081b05f6b1012e15c",
          "message": "chore(deps): update dependency nunit3testadapter to v6 (#98)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-01T11:50:38+01:00",
          "tree_id": "dc027e75166cef1b1db864af50836f94f0e77989",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/a4b69cbfdee1c7d79efbd31081b05f6b1012e15c"
        },
        "date": 1772362327694,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 312.256064585277,
            "unit": "ns",
            "range": "± 1.2030735338364082"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 303.024870634079,
            "unit": "ns",
            "range": "± 1.7067375978077841"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "625927ddc5ce6b6b5d37f8913118eea85e49fdbb",
          "message": "Fix benchmark execution (#115)",
          "timestamp": "2026-04-02T10:31:55+02:00",
          "tree_id": "4c204a391ab810db12494316dc1da725709f6b7a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/625927ddc5ce6b6b5d37f8913118eea85e49fdbb"
        },
        "date": 1775118800893,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 171.1530386130015,
            "unit": "ns",
            "range": "± 0.8264392136485719"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 169.6933375597,
            "unit": "ns",
            "range": "± 0.8757409713048361"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "336c5b46dc4ede91e5dd6e409354f1483e485d42",
          "message": "chore(deps): update andstor/file-existence-action digest to 558493d (#116)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-02T19:30:20+02:00",
          "tree_id": "ed81735c4d2fe03e9d96a557aff37cc0f9e6e267",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/336c5b46dc4ede91e5dd6e409354f1483e485d42"
        },
        "date": 1777743115221,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 180.28998599733626,
            "unit": "ns",
            "range": "± 0.314161137207405"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 177.8805844613484,
            "unit": "ns",
            "range": "± 0.5903663348238603"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a936580c01853a64b8a724dee2576109631e8904",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.5.1 (#117)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-02T19:30:32+02:00",
          "tree_id": "8bb0395492d7e90e836682cf306326148422dce8",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/a936580c01853a64b8a724dee2576109631e8904"
        },
        "date": 1777743131687,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 177.0266945872988,
            "unit": "ns",
            "range": "± 1.4735951443307156"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 200.94462051391602,
            "unit": "ns",
            "range": "± 2.776081283723889"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "066d37ae6f97b89e8f33ae7f1259df6ab6c34a87",
          "message": "chore(deps): update dependency coverlet.collector to v10 (#118)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-02T19:30:47+02:00",
          "tree_id": "f87290c757e0e96210eebc8525c6fb246ea7546a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/066d37ae6f97b89e8f33ae7f1259df6ab6c34a87"
        },
        "date": 1777743147354,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 176.95914237122787,
            "unit": "ns",
            "range": "± 3.776854623351378"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 173.10239789119134,
            "unit": "ns",
            "range": "± 4.814070821275993"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a16e245a9c6f9a44ae73e1b63b05a773b76686de",
          "message": "chore(deps): update dependency coverlet.msbuild to v10 (#119)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-04T09:23:10+02:00",
          "tree_id": "c2cc5d47055b1257d2823f6c1bcad4633f39f0ef",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/a16e245a9c6f9a44ae73e1b63b05a773b76686de"
        },
        "date": 1777879481484,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 168.57231242840106,
            "unit": "ns",
            "range": "± 1.3073384818937945"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 171.84946261002466,
            "unit": "ns",
            "range": "± 2.42790891476453"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "989fc1b594c8af4b67e08c34188e725eacd54f97",
          "message": "chore(deps): update benchmark-action/github-action-benchmark action to v1.22.1 (#120)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-01T15:02:52+02:00",
          "tree_id": "d5699f3aebae1b0cecf0ea4c0d9dda9ed1a7d617",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/989fc1b594c8af4b67e08c34188e725eacd54f97"
        },
        "date": 1780319066847,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 169.08714260504797,
            "unit": "ns",
            "range": "± 0.900282146956001"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 178.52847530841828,
            "unit": "ns",
            "range": "± 1.038587320467372"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "32463c93a2566c46be13e92860014bf6d288af0d",
          "message": "chore(deps): update dependency coverlet.collector to 10.0.1 (#121)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-01T15:03:07+02:00",
          "tree_id": "f807ceca8306657924a4505b749e6279d61c6a22",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/32463c93a2566c46be13e92860014bf6d288af0d"
        },
        "date": 1780319077707,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 164.63706871179434,
            "unit": "ns",
            "range": "± 0.40223563335689827"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 173.87035145209387,
            "unit": "ns",
            "range": "± 0.2892451332681745"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f579d1984ee35c91616a9f10dba6d00edbc1fcbc",
          "message": "chore(deps): update dependency coverlet.msbuild to 10.0.1 (#122)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-01T21:52:55+02:00",
          "tree_id": "8afbe0c8a20d69d28560dea9653be8ed911812e9",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/f579d1984ee35c91616a9f10dba6d00edbc1fcbc"
        },
        "date": 1780343674023,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 166.09179588953654,
            "unit": "ns",
            "range": "± 2.5625674702293355"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 176.42385749022165,
            "unit": "ns",
            "range": "± 1.3303329848688894"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a990ce4ca94addeb6a6294b3ead8cee0a14652f3",
          "message": "chore(deps): update dependency microsoft.codeanalysis.csharp.analyzer.testing to 1.1.4 (#123)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-01T21:53:13+02:00",
          "tree_id": "5c553a926c8cbce0be5dfc18b4a0ba2a887fcede",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/a990ce4ca94addeb6a6294b3ead8cee0a14652f3"
        },
        "date": 1780343682492,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 181.82583125999994,
            "unit": "ns",
            "range": "± 1.2294236861871257"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 196.11739933490753,
            "unit": "ns",
            "range": "± 1.7087049747140564"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "235f1266ef555f5bfeca44f1128a4a870149823e",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.6.0 (#125)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-01T21:54:00+02:00",
          "tree_id": "e8f9938949687fecf9ad7e215113c61edb9cceef",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/235f1266ef555f5bfeca44f1128a4a870149823e"
        },
        "date": 1780343787946,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 169.42342493931451,
            "unit": "ns",
            "range": "± 0.9711294247823357"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 185.97157607078552,
            "unit": "ns",
            "range": "± 1.8851137843488335"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cfd6cb86a5ace9c49df08e9da8626adeed6a351d",
          "message": "chore(deps): update dependency nunit to 4.6.1 (#126)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-01T22:28:07+02:00",
          "tree_id": "154c4c1ef0bf18d7c39868b64aef24593c8e4abd",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/cfd6cb86a5ace9c49df08e9da8626adeed6a351d"
        },
        "date": 1780345776392,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 174.59410645280565,
            "unit": "ns",
            "range": "± 0.6896404262489361"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 178.57626121838888,
            "unit": "ns",
            "range": "± 1.0569611813191446"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e552ec5daaf596b4a1c245b67fcf2407c111f71d",
          "message": "chore(deps): update dependency microsoft.codeanalysis.csharp.codefix.testing to 1.1.4 (#124)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-01T22:28:23+02:00",
          "tree_id": "5f01207825263c7ec79ff5450afd1173df4b7d29",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e552ec5daaf596b4a1c245b67fcf2407c111f71d"
        },
        "date": 1780345804334,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 180.71016550064087,
            "unit": "ns",
            "range": "± 1.9492277934265803"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 187.4088970343272,
            "unit": "ns",
            "range": "± 0.7627348073687548"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4bee0becbefac33bc9e23e0a680605d9972a423c",
          "message": "chore(deps): update actions/checkout action to v7 (#129)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-03T12:07:53+02:00",
          "tree_id": "e34e5a7054835e535581b5bfb20fb51b3bcb0d69",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/4bee0becbefac33bc9e23e0a680605d9972a423c"
        },
        "date": 1783073366676,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 166.54927107266016,
            "unit": "ns",
            "range": "± 1.7796469977519065"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 165.78606878916423,
            "unit": "ns",
            "range": "± 0.4104964514370562"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27604a62bf455950bbe8f0afc49ba911d9a49098",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.7.0 (#128)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-03T12:07:24+02:00",
          "tree_id": "26d2ef506e05cd5ca191227fcc4a5f156087c538",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/27604a62bf455950bbe8f0afc49ba911d9a49098"
        },
        "date": 1783073371072,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 167.52796402398278,
            "unit": "ns",
            "range": "± 1.6664134031606679"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 184.8441299029759,
            "unit": "ns",
            "range": "± 0.7450631815554689"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c7dcfcfbc96da6c1c8e68de1d6616a3eefcff24d",
          "message": "chore(deps): update dependency awesomeassertions to 9.5.0 (#132)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-01T08:15:10+02:00",
          "tree_id": "e515a23d8a7675c90a20dac51c7c489c78ffe159",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/c7dcfcfbc96da6c1c8e68de1d6616a3eefcff24d"
        },
        "date": 1785565006020,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 175.6116600036621,
            "unit": "ns",
            "range": "± 1.7299457949577977"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 179.01119598547618,
            "unit": "ns",
            "range": "± 2.973516739199975"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b68c2568e8c09bacd7a585f967d4470515ea2cf7",
          "message": "chore(deps): update coverallsapp/github-action digest to 8d6379e (#131)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-01T08:15:26+02:00",
          "tree_id": "02b16b207318a797c15a5e481a2f7cb057b30927",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/b68c2568e8c09bacd7a585f967d4470515ea2cf7"
        },
        "date": 1785565024086,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 187.44098426614488,
            "unit": "ns",
            "range": "± 1.9497247496820014"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 198.19217643737792,
            "unit": "ns",
            "range": "± 2.201682918400959"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1dba8e04304a892717f76b62fa888902fafc7655",
          "message": "Split docs for MSTest and AA (#130)\n\n* This allows keeping MSTest3 for these documentation tests, but upgrade to MSTest4 for the rest",
          "timestamp": "2026-08-01T09:01:17+02:00",
          "tree_id": "88b042f447f52d2061c372061e74ca783617c744",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/1dba8e04304a892717f76b62fa888902fafc7655"
        },
        "date": 1785567769063,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 166.57038895289102,
            "unit": "ns",
            "range": "± 0.4165476566878917"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 167.29070558547974,
            "unit": "ns",
            "range": "± 0.7794933206340365"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "19211e42671e941dc1547f071973c4011ef64568",
          "message": "Fix NU1507 warning (#138)\n\nFix warning NU1507: There are 2 package sources defined in your configuration. When using central package management, please map your package sources with package source mapping (https://aka.ms/nuget-package-source-mapping) or specify a single package source.\n\nThis error can occur if no nuget.config is available and a system configuration is picked up.",
          "timestamp": "2026-08-03T11:27:10+02:00",
          "tree_id": "f54fe506b36493740a252cdb2478914e1f2595ca",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/19211e42671e941dc1547f071973c4011ef64568"
        },
        "date": 1785749326501,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 177.06820288300514,
            "unit": "ns",
            "range": "± 3.4875099460835566"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 190.14019275506337,
            "unit": "ns",
            "range": "± 3.3004138880535177"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e18ac2f8f5e0dda3c03e030ad8560f7c4a695d4f",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.8.1 (#134)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-03T11:58:55+02:00",
          "tree_id": "57f61b1894658b91e4deffc881b3bf11b0a1ae7e",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e18ac2f8f5e0dda3c03e030ad8560f7c4a695d4f"
        },
        "date": 1785751226717,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 146.44579154253006,
            "unit": "ns",
            "range": "± 0.6886098422100141"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 148.6011197226388,
            "unit": "ns",
            "range": "± 1.512678995723694"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7bdf50a869de7a293b102cf7b6c032ed68a3ea3f",
          "message": "chore(deps): update dependency microsoft.codeanalysis.analyzers to 5.6.0 (#133)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-03T11:59:18+02:00",
          "tree_id": "6a36c115ba98d9ddb9b71d73d86db35f500cd56a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/7bdf50a869de7a293b102cf7b6c032ed68a3ea3f"
        },
        "date": 1785751257411,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 186.15398030281068,
            "unit": "ns",
            "range": "± 2.3441676069498545"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 190.36690538663132,
            "unit": "ns",
            "range": "± 1.4361268135301315"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6257dc5201570855bb1756befb569e59f9427307",
          "message": "chore(deps): update actions/setup-dotnet action to v6 (#136)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-03T16:02:49+02:00",
          "tree_id": "ffb094b835e08e9d89ed9dd665579e82f3f110d9",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/6257dc5201570855bb1756befb569e59f9427307"
        },
        "date": 1785765851130,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 127.92506926059723,
            "unit": "ns",
            "range": "± 1.4796238443289953"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 170.89704743027687,
            "unit": "ns",
            "range": "± 3.199446395748652"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad03723304bf5b6333a5fd6e9b0df20d454086a8",
          "message": "Upgrade to MSTest 4.x (#137)",
          "timestamp": "2026-08-04T11:06:20+02:00",
          "tree_id": "208484000f57010d28599002167554e46614103a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/ad03723304bf5b6333a5fd6e9b0df20d454086a8"
        },
        "date": 1785834479895,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 201.75927551587424,
            "unit": "ns",
            "range": "± 1.3672197219997033"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 205.4025184949239,
            "unit": "ns",
            "range": "± 1.45775900883501"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "adad763a5d529b5c8d929604a6979aea5e2d9625",
          "message": "Merge pull request #139 from AwesomeAssertions/cbersch/restrict-update-of-nunit-and-mstest\n\nRestrict update of NUnit and MSTest",
          "timestamp": "2026-08-06T13:19:52+02:00",
          "tree_id": "2a57151780cf7b331a3cef361d03c95170f637c5",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/adad763a5d529b5c8d929604a6979aea5e2d9625"
        },
        "date": 1786015292310,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 172.39887667894362,
            "unit": "ns",
            "range": "± 3.9716774816038574"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 180.22666311264038,
            "unit": "ns",
            "range": "± 1.9330793880525667"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd80a091c515e44940290ea5e76a44c2806ca061",
          "message": "Merge pull request #146 from AwesomeAssertions/renovate/major-dotnet-monorepo\n\nchore(deps): update dependency microsoft.codeanalysis.csharp.workspaces to v5",
          "timestamp": "2026-09-01T06:18:54+02:00",
          "tree_id": "1ebb6a5bedba39607cff196e62fdd4b4ad1a2524",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/cd80a091c515e44940290ea5e76a44c2806ca061"
        },
        "date": 1788236427898,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 164.5600073678153,
            "unit": "ns",
            "range": "± 0.9456819892304736"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 164.12761856042422,
            "unit": "ns",
            "range": "± 0.5074430065112389"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e33ec4948e6ff544f47b4b9b53117a7c2e57d4af",
          "message": "Merge pull request #147 from AwesomeAssertions/renovate/major-xunit-dotnet-monorepo\n\nchore(deps): update dependency xunit.runner.visualstudio to v4",
          "timestamp": "2026-09-01T06:19:19+02:00",
          "tree_id": "25476991b6beda2d3d9c31636d40a8f755d65fad",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e33ec4948e6ff544f47b4b9b53117a7c2e57d4af"
        },
        "date": 1788236451654,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 173.27177771500178,
            "unit": "ns",
            "range": "± 1.387128835284171"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 185.09093708651406,
            "unit": "ns",
            "range": "± 0.6935678184091584"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "44e3c0ed5f4346df4c171be0263426649f4511fd",
          "message": "Merge pull request #145 from AwesomeAssertions/renovate/renovate-44.x\n\nchore(deps): update dependency renovate to v44.53.0",
          "timestamp": "2026-09-01T06:20:09+02:00",
          "tree_id": "d7e930bc0f28722b87cd331a6d1b0d37d932f4e3",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/44e3c0ed5f4346df4c171be0263426649f4511fd"
        },
        "date": 1788236500175,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 176.51521965435572,
            "unit": "ns",
            "range": "± 1.2732980051333416"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 182.0118136326472,
            "unit": "ns",
            "range": "± 1.713752514548056"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e2ae94c4002cc0eeffdaf097f2a485cd5d5d868d",
          "message": "Merge pull request #143 from AwesomeAssertions/renovate/vstest-monorepo\n\nchore(deps): update dependency microsoft.net.test.sdk to 18.9.0",
          "timestamp": "2026-09-01T06:20:43+02:00",
          "tree_id": "ca1fb81470e64414c2ebbf8c35dd5309eb86f145",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e2ae94c4002cc0eeffdaf097f2a485cd5d5d868d"
        },
        "date": 1788236622022,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 127.441129054342,
            "unit": "ns",
            "range": "± 0.8343969388091694"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 126.44360310236613,
            "unit": "ns",
            "range": "± 0.9841964430232146"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe07525e86b01418297927050ea210cd3ccc6503",
          "message": "Merge pull request #144 from AwesomeAssertions/renovate/nunit3testadapter-6.x\n\nchore(deps): update dependency nunit3testadapter to 6.3.0",
          "timestamp": "2026-09-01T06:20:25+02:00",
          "tree_id": "336737eb234aba3b1fb46a8edeef9209374ad371",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/fe07525e86b01418297927050ea210cd3ccc6503"
        },
        "date": 1788236641874,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 198.79031559626262,
            "unit": "ns",
            "range": "± 3.3391732469893047"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 178.37045469428554,
            "unit": "ns",
            "range": "± 5.636493974714656"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb500af5d1b6a75ffb80c20dd51b42c39531fac3",
          "message": "Merge pull request #141 from AwesomeAssertions/renovate/awesomeassertions-9.x\n\nchore(deps): update dependency awesomeassertions to 9.6.0",
          "timestamp": "2026-09-01T06:21:27+02:00",
          "tree_id": "76c6e4f66247c2bad16601e983f313fef19d8773",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/fb500af5d1b6a75ffb80c20dd51b42c39531fac3"
        },
        "date": 1788236704400,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 138.23567029408045,
            "unit": "ns",
            "range": "± 0.5888929573304206"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 150.67648894446236,
            "unit": "ns",
            "range": "± 0.34851990091874446"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55f9b3e13774c5d041033ab5e78bdaccf8e5626f",
          "message": "Merge pull request #142 from AwesomeAssertions/renovate/dotnet-monorepo\n\nchore(deps): update dependency microsoft.codeanalysis.analyzers to 5.9.0",
          "timestamp": "2026-09-01T06:20:58+02:00",
          "tree_id": "46110c129e6368fbed819df7e6facd6003ab4aba",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/55f9b3e13774c5d041033ab5e78bdaccf8e5626f"
        },
        "date": 1788236713762,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 171.92807472546895,
            "unit": "ns",
            "range": "± 2.5329256547396706"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 179.51654287746973,
            "unit": "ns",
            "range": "± 0.6120130658541939"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d393b2b27df4df886343f05591085e2ac241e193",
          "message": "chore(deps): update dependency renovate to v44.61.6 (#148)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-04T09:37:55+02:00",
          "tree_id": "a368857ddfe4b6402bde10a118c7ceb03e5e3e5a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/d393b2b27df4df886343f05591085e2ac241e193"
        },
        "date": 1788507563423,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 169.32912029822668,
            "unit": "ns",
            "range": "± 0.34175567947465507"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 183.6593407222203,
            "unit": "ns",
            "range": "± 0.47275643728978894"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "wordkap@gmail.com",
            "name": "Artyom M.",
            "username": "ScarletKuro"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ac2e7785ca9f45baa1128ee8a0fa9bcc7e84b99",
          "message": "Use NuGet Trusted Publishing for releases (#149)\n\nCo-authored-by: Lukas Grützmacher <44983012+lg2de@users.noreply.github.com>",
          "timestamp": "2026-09-05T13:59:52+03:00",
          "tree_id": "e0aa6541943ce4f17fa0f056bfd0ac2aef278659",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/9ac2e7785ca9f45baa1128ee8a0fa9bcc7e84b99"
        },
        "date": 1788606092096,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 115.91555328369141,
            "unit": "ns",
            "range": "± 3.9445626906023934"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 131.3154039978981,
            "unit": "ns",
            "range": "± 1.8475322983258915"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89852176e6c0b320f350fc630cb6a0ecefc3910b",
          "message": "Split analyzer and code fixers into two assemblies (#150)",
          "timestamp": "2026-09-28T07:39:34+02:00",
          "tree_id": "2747d586d04e6e185bbee90a3a1c5f0ef3d4caf8",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/89852176e6c0b320f350fc630cb6a0ecefc3910b"
        },
        "date": 1790574043854,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 125.38930126598903,
            "unit": "ns",
            "range": "± 0.7513360720188421"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 123.51366920471192,
            "unit": "ns",
            "range": "± 0.1544434870050138"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef5e7442a90b893716ce4f6d4d3422817fc982ee",
          "message": "Bump adm-zip and renovate (#151)\n\nBumps [adm-zip](https://github.com/cthackers/adm-zip) to 0.6.1 and updates ancestor dependency [renovate](https://github.com/renovatebot/renovate). These dependencies need to be updated together.\n\n\nUpdates `adm-zip` from 0.6.0 to 0.6.1\n- [Release notes](https://github.com/cthackers/adm-zip/releases)\n- [Changelog](https://github.com/cthackers/adm-zip/blob/master/history.md)\n- [Commits](https://github.com/cthackers/adm-zip/compare/v0.6.0...v0.6.1)\n\nUpdates `renovate` from 44.61.6 to 44.106.0\n- [Release notes](https://github.com/renovatebot/renovate/releases)\n- [Commits](https://github.com/renovatebot/renovate/compare/44.61.6...44.106.0)\n\n---\nupdated-dependencies:\n- dependency-name: adm-zip\n  dependency-version: 0.6.1\n  dependency-type: indirect\n- dependency-name: renovate\n  dependency-version: 44.106.0\n  dependency-type: direct:development\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-09-28T12:01:12+02:00",
          "tree_id": "2913f57a4865da675c3970df8b436e3b19986cf4",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/ef5e7442a90b893716ce4f6d4d3422817fc982ee"
        },
        "date": 1790589758395,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 131.70772955814996,
            "unit": "ns",
            "range": "± 0.5441296416291509"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 133.6844216267268,
            "unit": "ns",
            "range": "± 1.2654074888283289"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e517ec921ff824719f2f843b0dc363d147627648",
          "message": "Fix benchmark tests on main (#153)",
          "timestamp": "2026-09-28T14:00:15+02:00",
          "tree_id": "93f8a517f39fe4d8dc4c40beb081350a0f8865ba",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e517ec921ff824719f2f843b0dc363d147627648"
        },
        "date": 1790596905591,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 170.8848283926646,
            "unit": "ns",
            "range": "± 1.2630164687944856"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 186.6275643825531,
            "unit": "ns",
            "range": "± 1.5295823665466037"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c110ed098033311a28dbed9bd01d35f0bb6f5593",
          "message": "chore(deps): update dependency nunit to v5 (#160)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T06:41:36+02:00",
          "tree_id": "e16271bc5d28974b0e77048044aa0ca93c8f765a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/c110ed098033311a28dbed9bd01d35f0bb6f5593"
        },
        "date": 1790829792129,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 167.54736015001933,
            "unit": "ns",
            "range": "± 1.0090142905412516"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 173.22649363676706,
            "unit": "ns",
            "range": "± 1.3408569506224406"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ce712f1d6cd2f071ce88493223b9caad5498355d",
          "message": "chore(deps): update mstest monorepo to 4.4.1 (#159)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T06:41:53+02:00",
          "tree_id": "c3d282c6161b0de4db99957220a676ac2e3cffc3",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/ce712f1d6cd2f071ce88493223b9caad5498355d"
        },
        "date": 1790829808553,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 180.7778691291809,
            "unit": "ns",
            "range": "± 1.8389075887492674"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 192.57806781927744,
            "unit": "ns",
            "range": "± 3.5365996072899506"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b387ff5c9c20eedcc310e9b550594aa2d0a0cc98",
          "message": "chore(deps): update dependency renovate to v44.126.1 (#158)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T06:42:22+02:00",
          "tree_id": "4680b681fc2a9a017b4ab554c23f018020738aea",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/b387ff5c9c20eedcc310e9b550594aa2d0a0cc98"
        },
        "date": 1790829838299,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 182.88457812581743,
            "unit": "ns",
            "range": "± 2.002822143603058"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 203.59849246342978,
            "unit": "ns",
            "range": "± 2.46209106367626"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d1ed4f84c05565e0a6b2577df6d9909d58746139",
          "message": "chore(deps): update dependency coverlet.msbuild to 10.1.0 (#156)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T06:43:25+02:00",
          "tree_id": "78f50da69309fa6c5f9885627439b930640dfa41",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/d1ed4f84c05565e0a6b2577df6d9909d58746139"
        },
        "date": 1790829974338,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 180.58894116878508,
            "unit": "ns",
            "range": "± 4.885018889618101"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 172.77387828826903,
            "unit": "ns",
            "range": "± 3.9821021565703414"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c0e4560f4a6d5a0507bd9b0c95d66925764412b",
          "message": "chore(deps): update benchmark-action/github-action-benchmark action to v1.22.2 (#154)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T06:43:50+02:00",
          "tree_id": "d98588452dd8958b0a8ef71e0db417210ef668ca",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/9c0e4560f4a6d5a0507bd9b0c95d66925764412b"
        },
        "date": 1790829974505,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 142.40737311045328,
            "unit": "ns",
            "range": "± 1.284154312707964"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 151.2183759395893,
            "unit": "ns",
            "range": "± 1.5833877064278308"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4f113a9547565324d6cccd9a32b3e8dff0f03e2b",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.10.1 (#157)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T06:50:31+02:00",
          "tree_id": "27ebb4465a4930e9579abe48cc52bce7d7cdc242",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/4f113a9547565324d6cccd9a32b3e8dff0f03e2b"
        },
        "date": 1790830333240,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 195.9645140852247,
            "unit": "ns",
            "range": "± 0.6209821295478092"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 195.24651783704758,
            "unit": "ns",
            "range": "± 0.4706836644070133"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4236f8424dda00960b04cacc98bbdc6e6b6d00ac",
          "message": "chore(deps): update dependency coverlet.collector to 10.1.0 (#155)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-01T07:27:08+02:00",
          "tree_id": "4b23b18f8db286a855054f9a7656a8d28258d160",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/4236f8424dda00960b04cacc98bbdc6e6b6d00ac"
        },
        "date": 1790832563460,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 92.0096595558939,
            "unit": "ns",
            "range": "± 4.7758819312718"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 92.89514638582865,
            "unit": "ns",
            "range": "± 1.0145897954121768"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a272c072429e25af30c51d95b52c6f517f4e1345",
          "message": "chore(deps): update dependency renovate to v44.132.4 (#161)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-03T19:37:40+02:00",
          "tree_id": "b8bcddc7597ac29ca0ad374693be0c65fd0c2914",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/a272c072429e25af30c51d95b52c6f517f4e1345"
        },
        "date": 1791049156911,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 195.5774898290634,
            "unit": "ns",
            "range": "± 2.1532040269897563"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 194.70554962158204,
            "unit": "ns",
            "range": "± 1.2687897396443812"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "2921215+cbersch@users.noreply.github.com",
            "name": "Christoph Bersch",
            "username": "cbersch"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90c18862de12b99039e95968e6c32113af927474",
          "message": "Fix docs generation (#163)\n\n* Fix generate-docs script to fail upon error\n* Fix DocsGenerator to create correct docs for multiple old assertions which have one new assertion\n* Fix generation of NUnit4 docs",
          "timestamp": "2026-10-31T16:32:36+01:00",
          "tree_id": "05e130de4508b573906241c5850935bf99d5f812",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/90c18862de12b99039e95968e6c32113af927474"
        },
        "date": 1793460850770,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 174.99004379908243,
            "unit": "ns",
            "range": "± 1.7486507863429757"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 194.25156636799082,
            "unit": "ns",
            "range": "± 3.949966113783897"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7f2dcfa7a8b729ebaf8b67d46f24d5d8dbf5e8f",
          "message": "chore(deps): update mstest monorepo to 4.5.2 (#166)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T15:37:01+01:00",
          "tree_id": "0177d7be1e44b5b0335fbde84e26b8389074e83a",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e7f2dcfa7a8b729ebaf8b67d46f24d5d8dbf5e8f"
        },
        "date": 1793630316112,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 179.25976712887103,
            "unit": "ns",
            "range": "± 1.3486391900492352"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 193.85705858866373,
            "unit": "ns",
            "range": "± 3.0967770812256643"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "09119692e788ecfcdf275054ae9405442f7be10f",
          "message": "chore(deps): update dependency nunit3testadapter to 6.3.1 (#164)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T15:37:18+01:00",
          "tree_id": "614b71a0f925b3ad722e7a820c2213d93f5d5199",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/09119692e788ecfcdf275054ae9405442f7be10f"
        },
        "date": 1793630332442,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 99.00704682469367,
            "unit": "ns",
            "range": "± 2.2110300984126283"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 91.69564669132232,
            "unit": "ns",
            "range": "± 1.7203018359689974"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0849b35e9597e4fbe9511cc2f74789084ab533d",
          "message": "chore(deps): update dependency xunit.runner.visualstudio to 4.0.1 (#165)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T15:37:32+01:00",
          "tree_id": "ea5cc1fe910949427209909aac227a3d064858bb",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e0849b35e9597e4fbe9511cc2f74789084ab533d"
        },
        "date": 1793630351544,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 182.6140077749888,
            "unit": "ns",
            "range": "± 3.02439399297813"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 180.281681984663,
            "unit": "ns",
            "range": "± 3.4404400552577115"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "39346adb1dcf4755ad58447496f8764080cd2526",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.11.0 (#167)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-03T00:07:26+01:00",
          "tree_id": "fdc9cc0fc4925b3e2d08f6351cecfeb708bc1ab6",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/39346adb1dcf4755ad58447496f8764080cd2526"
        },
        "date": 1793660963293,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 183.83925419503993,
            "unit": "ns",
            "range": "± 6.867642568013671"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 192.33253484567007,
            "unit": "ns",
            "range": "± 2.124227556590101"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec74b67d518ea5d7146f0b05febdd151e7977902",
          "message": "chore(deps): update dependency coverlet.collector to 10.1.1 (#170)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T21:46:47+01:00",
          "tree_id": "2f7897885562ccd5e1dde6f6e1de3b450813809d",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/ec74b67d518ea5d7146f0b05febdd151e7977902"
        },
        "date": 1796158095148,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 181.62166678905487,
            "unit": "ns",
            "range": "± 1.1211047550360382"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 171.5915910720825,
            "unit": "ns",
            "range": "± 0.8997673724747489"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88249d8dcbc07fafff2f38bc755c12e0add9a6c8",
          "message": "chore(deps): update dependency renovate to v44.264.1 (#173)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T21:47:52+01:00",
          "tree_id": "c2a3cede423d6848b1b6fd8a3f500f1bb61841da",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/88249d8dcbc07fafff2f38bc755c12e0add9a6c8"
        },
        "date": 1796158155132,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 171.4707590511867,
            "unit": "ns",
            "range": "± 1.5198797061247333"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 175.38713568907517,
            "unit": "ns",
            "range": "± 0.4188394033050107"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0e2dd6e30f5c5afcbbc4a43bd5a0102893396ad6",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.12.0 (#172)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T21:47:37+01:00",
          "tree_id": "144667fb9fa88615623d2483bd278e64d2dd5785",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/0e2dd6e30f5c5afcbbc4a43bd5a0102893396ad6"
        },
        "date": 1796158189634,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 113.04955768346787,
            "unit": "ns",
            "range": "± 7.9445958361191344"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 112.77076402131249,
            "unit": "ns",
            "range": "± 2.3467742164694196"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03387c95ac76e60b3b34ef267aa561b66e6a85df",
          "message": "chore(deps): update dotnet monorepo to 5.12.0 (#174)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-01T21:48:23+01:00",
          "tree_id": "ca45d6a34016865b5e039f00f22521ab5dbd800e",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/03387c95ac76e60b3b34ef267aa561b66e6a85df"
        },
        "date": 1796158258651,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 186.37418426573277,
            "unit": "ns",
            "range": "± 3.2444307320111023"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 208.95363146066666,
            "unit": "ns",
            "range": "± 4.7943824499566805"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ad7db4d0ebb1e7ec3d02004cf89e211eb15a1811",
          "message": "chore(deps): update dependency renovate to v45 (#175)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T05:53:48+01:00",
          "tree_id": "5ff95e1b3d541184adc5ea3229f6d15a88afb140",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/ad7db4d0ebb1e7ec3d02004cf89e211eb15a1811"
        },
        "date": 1796187310556,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 133.0777024745941,
            "unit": "ns",
            "range": "± 1.9849718268482783"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 138.7092250585556,
            "unit": "ns",
            "range": "± 1.8010005027859541"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1f19808672606be74a0b2b4618a9c611533cd98",
          "message": "chore(deps): update dependency coverlet.msbuild to 10.1.1 (#171)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-22T09:24:49+01:00",
          "tree_id": "3eb03883bb992a236998c2ca024fc75cd8d5789f",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/e1f19808672606be74a0b2b4618a9c611533cd98"
        },
        "date": 1797927982236,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 152.52813071012497,
            "unit": "ns",
            "range": "± 2.964477860041235"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 141.83048636913298,
            "unit": "ns",
            "range": "± 2.3033756609333547"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3f81abe6774e22bee47690d1a859f3edeb7d0eeb",
          "message": "chore(deps): update dotnet monorepo to 5.13.0 (#182)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T13:56:44+01:00",
          "tree_id": "13fdcd1d8ae0708697d61df234c1958f7c5063ea",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/3f81abe6774e22bee47690d1a859f3edeb7d0eeb"
        },
        "date": 1798808309718,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 196.60987680298942,
            "unit": "ns",
            "range": "± 0.6995364559013894"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 214.5457679748535,
            "unit": "ns",
            "range": "± 1.266832371372137"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "179134afbe13a2ffaa7ecd55054f444246a97b40",
          "message": "chore(deps): update dependency nunit3testadapter to 6.4.0 (#180)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T13:57:16+01:00",
          "tree_id": "45a0bbf9dae9e2f6e017f387635a5a29142e9049",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/179134afbe13a2ffaa7ecd55054f444246a97b40"
        },
        "date": 1798808323460,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 178.95096928732735,
            "unit": "ns",
            "range": "± 1.48007650466007"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 176.77572682698568,
            "unit": "ns",
            "range": "± 2.4785871827545085"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55f7ce0bd5ae01bd115d22da5fe992b0118f646a",
          "message": "chore(deps): update dependency renovate to v45.61.0 (#181)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T13:57:05+01:00",
          "tree_id": "6c8504cb5d319395c85aa7078f58f0b693d61872",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/55f7ce0bd5ae01bd115d22da5fe992b0118f646a"
        },
        "date": 1798808327156,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 149.32798566818238,
            "unit": "ns",
            "range": "± 1.8764911890351377"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 148.52630386352538,
            "unit": "ns",
            "range": "± 0.8745424308544555"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18b838cf8741db53e912e7bcdad1884ef3dfcaa7",
          "message": "chore(deps): update dependency microsoft.net.test.sdk to 18.13.0 (#178)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T13:58:00+01:00",
          "tree_id": "f9f1f24191a097f54720aedf9d2a864be4e740eb",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/18b838cf8741db53e912e7bcdad1884ef3dfcaa7"
        },
        "date": 1798808425866,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 192.20946809450786,
            "unit": "ns",
            "range": "± 1.3407651636294649"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 217.20199673175813,
            "unit": "ns",
            "range": "± 0.6362139964873841"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "469ef187b31d68532b1d270b8c963f5f43e0ef0b",
          "message": "chore(deps): update dependency xunit.runner.visualstudio to 4.0.2 (#176)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T14:00:55+01:00",
          "tree_id": "99271b784c04fc7caa449dabab8bc57ab984a7ef",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/469ef187b31d68532b1d270b8c963f5f43e0ef0b"
        },
        "date": 1798808597056,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 128.81754199663797,
            "unit": "ns",
            "range": "± 2.0317844575251773"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 127.7352533681052,
            "unit": "ns",
            "range": "± 0.5150129827917529"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dd25e2d00a61da6387b9240f2ddb347754c305a5",
          "message": "chore(deps): update dependency nunit to 5.1.0 (#179)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T16:06:04+01:00",
          "tree_id": "277fb1a684f55ef540ab7a54a940ca71672ec3fc",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/dd25e2d00a61da6387b9240f2ddb347754c305a5"
        },
        "date": 1798816062171,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 190.36698630650838,
            "unit": "ns",
            "range": "± 1.810072704147196"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 205.58492240309715,
            "unit": "ns",
            "range": "± 3.7836975940400284"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "29139614+renovate[bot]@users.noreply.github.com",
            "name": "renovate[bot]",
            "username": "renovate[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "15083b153862a1e7fc829e79604edf54fd7d9dcd",
          "message": "chore(deps): update mstest monorepo to 4.5.3 (#177)\n\nCo-authored-by: renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T16:05:50+01:00",
          "tree_id": "bb430aa77b42f67e329cad92b2f04f2fef28fbed",
          "url": "https://github.com/AwesomeAssertions/AwesomeAssertions.analyzers/commit/15083b153862a1e7fc829e79604edf54fd7d9dcd"
        },
        "date": 1798816063363,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.MinimalCompilation_SingleSource_ObjectStatement_Analyzing",
            "value": 94.264680960904,
            "unit": "ns",
            "range": "± 3.570947385927487"
          },
          {
            "name": "AwesomeAssertions.Analyzers.BenchmarkTests.AwesomeAssertionsBenchmarks.SmallCompilation_MultipleSources_StringAssertions_Analyzing",
            "value": 95.40602085420063,
            "unit": "ns",
            "range": "± 1.9586227030918053"
          }
        ]
      }
    ]
  }
}