export const siteConfig = {
  "name": "고형규",
  "title": "백엔드 엔지니어 | Java · Spring Boot · AWS",
  "description": "고형규의 백엔드 엔지니어 포트폴리오",
  "accentColor": "#1d4ed8",
  "profilePhoto": "https://pub-1d62bbed806549fe95a5676d3fc13a50.r2.dev/profile.jpg",
  "social": {
    "email": "gudrb963@gmail.com",
    "github": "https://github.com/GHGHGHKO"
  },
  "aboutMe": "Java·Spring Boot로 편의점 택배와 통합회원 서비스를 개발하는 백엔드 엔지니어입니다. 동료 개발자가 병합 전에 변경 누락을 찾을 수 있도록 AI 코드 리뷰를 설계·도입했습니다. 개인 프로젝트 RunMarket에서는 Spring API와 Next.js 웹, React Native 앱을 연결했습니다. 현업이 처리 현황을 한눈에 보고 이상 징후를 빠르게 알아차릴 수 있게 만들고, 실제 업무가 끝까지 처리되는지 확인합니다.",
  "skills": [
    "사내 LLM API 연동",
    "Java 11 (기타 업무 서비스)",
    "Java 21 (blackpink·Spring Batch)",
    "Spring Boot",
    "Spring Security",
    "Spring Batch",
    "Oracle / PostgreSQL",
    "MyBatis / JPA",
    "Redis",
    "AWS KMS / IAM / Lambda",
    "Kubernetes / Docker",
    "JUnit 5",
    "TypeScript / Next.js / React Native",
    "Datadog / Scouter",
    "OpenSearch / Athena"
  ],
  "projects": [
    {
      "name": "AI 코드 리뷰 Agent",
      "description": "동료 개발자가 병합 전에 변경 누락을 발견할 수 있도록 Bitbucket 자동 리뷰와 증분 리뷰를 설계·구현했습니다. 도입 7주간 저장소 19개에서 PR 155건을 리뷰했고, 개발자들이 26개 PR에서 지적 약 60건을 병합 전에 수정했습니다.",
      "skills": [
        "사내 LLM API 연동",
        "Agent Tool Calling",
        "Bitbucket Webhook",
        "AWS Lambda",
        "Datadog / OpenSearch / Scouter"
      ],
      "links": [
        {
          "name": "기술 블로그 · AI 코드 리뷰 도입기",
          "url": "https://gsretail.tistory.com/100"
        }
      ],
      "detail": {
        "problem": "도입 직전 6주간 주요 저장소 3개의 PR 34건에서 작성자 외 리뷰와 승인이 없었습니다. 버그·정합성·보안·배포 선후관계와 변경 누락을 검토할 PR 리뷰 단계가 필요했습니다.",
        "analyze": [
          "diff뿐 아니라 주변 코드·관련 사용처를 함께 살피고, 필요할 때 로그·APM·SQL 등 운영 근거를 조회하도록 설계했습니다.",
          "실수로 열거나 바로 병합하는 PR은 검토 대상에서 제외하고, 코드 변경·승인·병합은 사람이 결정하도록 경계를 정했습니다."
        ],
        "action": [
          "Bitbucket PR 생성·업데이트 Webhook과 AWS Lambda를 연결하고, 비동기 실행·30초 유예·열린 PR 및 최신 커밋 확인을 구현했습니다.",
          "사내 LLM API에 코드와 OpenSearch·Datadog APM·Scouter SQL 조회 도구를 연결해 근거와 불확실성을 구분한 인라인·요약 코멘트를 작성하도록 했습니다.",
          "첫 리뷰 결과를 후속 커밋에 이어 붙여, 개발자가 수정하면 Agent가 추가 변경분과 관련 호출 경로를 다시 확인하고 결과를 PR에 남기도록 구현했습니다.",
          "Datadog Agent Observability로 MCP 호출 오류·단계별 시간·토큰 사용량·캐시 적중률·추정 비용을 관측했습니다.",
          "Atlassian MCP로 PR·커밋의 Confluence 링크를 읽어 요구사항 반영 여부를 검토하고, 리뷰 텍스트 4,000자 초과 시 한 단계 낮은 모델을 사용하는 분기 로직을 구현했습니다."
        ],
        "result": [
          "2026.12.01 재집계 기준: 도입 7주(2026.10.14~12.01)간 저장소 19개(GRM 17개·GSRHP 2개)의 PR 155건을 자동 리뷰했습니다. 리뷰 실행은 205회이며, 본인을 제외한 동료 개발자 7명의 PR 129건이 포함됩니다. 테스트 PR 7건과 봇 자체 저장소는 제외했습니다.",
          "측정 방법: 지적 520건을 집계하고 개발자 답글·조치 내역·후속 커밋·증분 리뷰에서 병합 전 수정 근거를 확인했습니다. 그 결과 26개 PR에서 약 60건의 수정을 확인했습니다. 운영 기동 실패 위험, refresh 토큰 갱신 실패, 컴파일 실패 관련 수정이 포함됩니다.",
          "리뷰 PR 155건 중 71건(46%)에서 개발자의 답글이나 수정이 있었습니다. 10.13 이후 생성된 GRM PR 기준 커버리지는 153/347건(44%), production 대상은 28/42건(67%)입니다. 전체 155건과는 집계 범위가 다릅니다.",
          "실패 이력 INSERT가 예외 재발생 시 같은 트랜잭션에서 롤백될 위험을 지적했습니다. 트랜잭션 밖에서 기록하도록 한 첫 수정 이후, 증분 리뷰로 다른 자동 로그인 경로의 기록 누락을 추가 발견했습니다. 추가 수정과 PR 병합이 기록됐으며, 오류가 발생해도 실패 이력이 남는 동작은 담당자에게 확인받았습니다.",
          "외부 인증정보의 ID 형식 차이로 정상 데이터가 삭제될 수 있는 경로를 지적해 삭제 중단 조건 반영으로 이어졌습니다.",
          "PR 유예 중 닫기·병합 시 미실행을 확인했습니다. critical·high 지적이 미해결인 채 머지된 PR 34건과 머지 후 리뷰된 PR 16건도 확인됐습니다. 봇은 머지를 막지 않으며, 사람 간 리뷰 증가나 정확도·생산성 개선율은 검증하지 않았습니다."
        ],
        "images": [
          {
            "src": "https://pub-1d62bbed806549fe95a5676d3fc13a50.r2.dev/code-review-AI-Agent-flow.png",
            "alt": "Bitbucket PR 이벤트에서 AI 코드 리뷰와 증분 리뷰로 이어지는 실행 흐름",
            "caption": "코드 리뷰 AI Agent 실행 흐름"
          }
        ],
        "caseStudy": {
          "title": "첫 수정 이후에도 남아 있던 로그인 경로를 찾은 사례",
          "description": "실패 이력을 저장한 뒤 예외를 다시 던지는 흐름에서, 같은 트랜잭션에 참여한 이력 INSERT가 롤백될 위험을 Agent가 지적했습니다. 담당자가 개발 DB에서 실패 이력이 보이지 않는 현상을 공유했습니다.",
          "steps": [
            "트랜잭션 밖에서 실패 이력을 남기도록 한 첫 수정의 후속 커밋을 증분 리뷰했습니다.",
            "다른 자동 로그인 호출 경로에서 같은 이력 기록이 빠진 점을 추가 발견해 수정으로 연결했습니다.",
            "추가 수정 후 두 번째 증분 리뷰에서 변경 범위 내 추가 발견 사항이 없었고 PR이 병합됐습니다. 오류가 발생해도 실패 이력이 남는 동작은 담당자에게 확인받았습니다."
          ],
          "note": "확인 범위는 해당 PR의 변경과 담당자 확인입니다. 운영 배포 여부와 모든 로그인 경로·예외의 검증을 의미하지 않습니다.",
          "image": {
            "src": "https://pub-1d62bbed806549fe95a5676d3fc13a50.r2.dev/login-failed-history-review-case-AI-Agent.png",
            "alt": "로그인 실패 이력의 롤백 위험 지적과 후속 증분 리뷰에서 다른 자동 로그인 경로 누락을 발견한 사례",
            "caption": "첫 지적부터 후속 커밋 재검토까지의 리뷰 사례"
          }
        }
      }
    },
    {
      "name": "RunMarket | 앱에서 뛴 기록을 웹에서 다시 보기",
      "description": "React Native 앱에서 네트워크가 끊겨도 러닝 기록을 저장하고 전송을 재시도하게 했습니다. Spring API로 조회하고 Next.js 마이페이지에서 기록과 이동 경로를 보도록 연결했습니다.",
      "skills": [
        "TypeScript",
        "Next.js",
        "React Native / Expo",
        "SQLite",
        "Spring Boot / WebFlux",
        "Redis"
      ],
      "links": [
        { "name": "서비스", "url": "https://about.runmarket.cc/" },
        { "name": "웹 기록 화면", "url": "https://github.com/runmarket-cc/runmarket-front/commit/3613ad29b3eb8457e0b1a6404342b751f6812def" },
        { "name": "앱 저장·동기화", "url": "https://github.com/runmarket-cc/runmarket-app/commit/7a6cb3472ed46a250a75658a742ec249d73820cc" },
        { "name": "모바일 QA PR", "url": "https://github.com/runmarket-cc/runmarket-app/pull/58" }
      ],
      "detail": {
        "problem": "달리는 중 네트워크가 끊겨도 기록을 잃지 않고, 달린 뒤에는 거리·페이스·이동 경로를 웹에서 확인할 수 있어야 했습니다.",
        "analyze": [
          "러닝 기록 저장·조회는 REST로, 러너와 관전자의 실시간 위치 공유는 WebSocket으로 분리했습니다.",
          "앱에서 전송에 실패해도 같은 러닝을 식별해 재전송할 수 있도록 로컬 저장과 전송 상태를 분리했습니다."
        ],
        "action": [
          "앱에서 SQLite에 기록을 먼저 저장하고, 실패한 전송은 같은 clientRunId로 다시 보내도록 재시도 큐를 만들었습니다.",
          "Spring에 러닝 기록 조회 API를 추가하고, Next.js 마이페이지에서 요약·무한 스크롤 목록·Leaflet 지도 상세를 구현했습니다.",
          "WebFlux·Redis로 실시간 위치를 중계하고 러너와 관전자의 소켓 접근 권한을 분리했습니다."
        ],
        "result": [
          "러너 화면 변경에서 회귀 테스트 11건과 TypeScript 검사를 통과했고, 별도 CI에서 Android 디버그 APK와 iOS 시뮬레이터 빌드를 확인했습니다. 실기기 E2E 검증과는 구분합니다.",
          "k6 예비 실험은 러너의 위치 송신 경로에 한정됐습니다. 관전자 구독·브로드캐스트와 전체 앱 성능은 검증하지 않았습니다."
        ]
      }
    },
    {
      "name": "택배 공통 인증·인가 서비스",
      "description": "우리동네GS 앱과 물류센터·편의점 장비가 각자 필요한 택배 API에 접근하도록 공통 인증·인가를 설계·구현했습니다. Redis 세션 장애 경험을 바탕으로 서명 토큰을 선택했고, 방문택배를 포함한 4개 연동 대상에 적용했습니다.",
      "skills": [
        "Java 21",
        "Spring Boot",
        "Spring Security",
        "AWS KMS"
      ],
      "links": [],
      "detail": {
        "problem": "우리동네GS 앱과 택배 서비스 연동에서 호출 주체별 인증과 고객 데이터 접근 제어가 필요했습니다.",
        "analyze": [
          "기존 Redis 세션 클러스터 장애 경험을 바탕으로 신규 공통 인증 서비스에 stateless 서명 토큰 방식을 선택했습니다.",
          "JWT sub의 고객 식별자 추측 위험을 고려해 암호화하고, 개인키를 서버에 직접 보관하지 않도록 AWS KMS를 선택했습니다."
        ],
        "action": [
          "동료의 RS256 제안을 반영해 KMS Sign·Verify 기반 토큰 발급·검증·갱신과 IAM 접근 제어를 구현했습니다. 요청마다 KMS Verify로 서명을 검증합니다.",
          "시작 시 GenerateDataKey로 발급한 데이터 키를 메모리에서 재사용하고, JWT에는 암호화된 데이터 키를 담았습니다. 수신 Pod는 KMS Decrypt로 키를 복원하도록 구현했습니다.",
          "Spring Security Filter Chain에서 서비스·장비별 API 권한을 확인하고 sub를 복호화·추출한 뒤, API가 해당 고객 PK로 데이터를 조회하도록 구성했습니다."
        ],
        "result": [
          "2024.06 착수, 2024.12 운영 배포 후 비즈니스 일정에 따라 2025.04 실제 서비스를 오픈했습니다.",
          "우리동네GS·물류센터 소터기·편의점 택배장비·방문택배의 공통 인증에 적용했습니다.",
          "임의 생성 JWT 인증 거부와 개발 환경에서 대칭 키 회전 후 기존 암호문 복호화를 직접 확인했습니다."
        ],
        "images": [
          {
            "src": "https://pub-1d62bbed806549fe95a5676d3fc13a50.r2.dev/blackpink-common-authentication-and-authorization.png",
            "alt": "AWS KMS와 Spring Security를 이용한 택배 공통 인증·인가 서비스 구조",
            "caption": "택배 공통 인증·인가 서비스 구조"
          }
        ]
      }
    },
    {
      "name": "GS25·GSSHOP 통합회원(GRM) 출시 이후 운영 고도화",
      "description": "OpenSearch 비용을 낮추기 위해 불필요한 로그부터 정리해 담당 범위의 적재량을 하루 약 43.5GB 줄였습니다. OpenSearch 보존 기간을 7일에서 2일로 줄이고 노드를 소형화했으며, 기존 S3 로그는 Athena에서 날짜별로 최대 1년까지 조회할 수 있게 했습니다.",
      "skills": [
        "Java 11",
        "Spring Boot",
        "PostgreSQL",
        "OpenSearch",
        "AWS S3 / Athena"
      ],
      "links": [],
      "detail": {
        "problem": "통합회원 운영에서 OpenSearch 비용을 줄이되 장애 분석에 필요한 로그는 남겨야 했습니다.",
        "analyze": [
          "변경 범위가 작고 감축 효과가 큰 로그부터 찾았습니다. AI가 Nuxt 디버그 로그와 회원 API에서 공통 필터와 중복되는 요청·응답 로그를 후보로 짚었습니다.",
          "OpenSearch의 보존 기간을 그대로 늘리기보다, 이미 S3에 쌓이는 데이터를 장기 조회에 활용하기로 했습니다."
        ],
        "action": [
          "담당자에게 Nuxt 디버그 로그를 사용하지 않는다는 점을 확인한 뒤 설정을 바꾸고, 회원 API의 중복 로깅 구문 155개를 제거했습니다. 필요한 로그가 남는지 개발 환경에서 검증했습니다.",
          "OpenSearch 보존 기간을 7일에서 2일로 줄였습니다. S3 로그를 바탕으로 날짜별 조회가 가능한 Athena 외부 테이블을 직접 만들었습니다."
        ],
        "result": [
          "공통 요청 필터 로그 건수로 트래픽을 보정한 운영 비교에서 담당 범위의 적재량이 약 43.5GB/일 줄었습니다. 팀 1차 배포 기준 GRM 전체 감소량인 약 87GB/일(40.7%)과는 집계 범위가 다릅니다.",
          "OpenSearch 노드를 소형화했고, 최근 로그는 OpenSearch에서, 과거 로그는 Athena에서 날짜별로 최대 1년까지 확인할 수 있게 됐습니다.",
          "같은 팀에서 비밀번호 찾기 인증·요청 회원 식별·인증번호 만료 결함 3건도 운영에 반영하고 확인했습니다."
        ]
      }
    },
    {
      "name": "AI 장애 분석 Agent",
      "description": "장애 알림을 받은 운영자가 여러 도구를 오가며 근거를 모으는 과정을 줄이기 위해, APM·외부 연동 로그·SQL을 조회하고 분석 결과를 전달하는 흐름을 구현했습니다. GS&POINT 연동 장애 분석에 적용했습니다.",
      "skills": [
        "사내 LLM API 연동",
        "Datadog Workflow",
        "AWS Lambda",
        "APM / Flame Graph",
        "Scouter SQL"
      ],
      "links": [],
      "detail": {
        "problem": "알림을 받은 뒤 호출 흐름·외부 응답·SQL 실행 정보를 여러 도구에서 모아 장애 상황을 파악해야 했습니다.",
        "analyze": [
          "APM Trace·Flame Graph의 호출 흐름과 timeout 지점, 외부 시스템 요청·응답, SQL 실행 빈도·소요 시간을 함께 분석하도록 구성했습니다.",
          "운영자가 별도로 요청하지 않아도 장애 근거를 모으기 시작하도록 Datadog Monitor 알림을 실행 기준으로 삼았습니다."
        ],
        "action": [
          "Datadog Monitor → Datadog Workflow → Lambda Agent → 운영 근거 분석 → 결과 전달 흐름을 구현했습니다.",
          "APM Trace·Flame Graph, 외부 연동 로그 및 Scouter SQL 조회 도구를 Agent에 연결했습니다."
        ],
        "result": [
          "GS&POINT 연동 장애 분석에 적용했습니다. 알림에서 Agent 실행·분석 결과 전달까지 자동화했습니다.",
          "자동 복구·운영 변경·장애 원인 확정은 자동화 범위에 포함하지 않았습니다. 정확도·MTTR 개선 수치는 별도로 검증하지 않았습니다."
        ]
      }
    },
    {
      "name": "편의점택배 제휴·방문택배 백엔드",
      "description": "현업이 방문택배 접수·환불 건수를 볼 수 있도록 Datadog 대시보드와 알림을 만들고, 운송장 번호로 처리 흐름을 추적하게 했습니다. 오픈 후 미처리 86건을 복구하고 고객 환불과 알림톡 발송까지 확인했습니다.",
      "skills": [
        "Java 11",
        "Spring Boot",
        "PostgreSQL",
        "Spring Batch",
        "Datadog"
      ],
      "links": [],
      "detail": {
        "problem": "방문택배 오픈 이후에도 현업이 개발자에게 매번 묻지 않고 접수·환불 현황을 확인하고 이상 징후를 알아차릴 수 있어야 했습니다.",
        "analyze": [
          "접수·환불 건수로 서비스 전반을 살피고, 이상이 생기면 운송장 단위로 개별 처리 흐름을 따라갈 수 있도록 관측 방식을 나눴습니다."
        ],
        "action": [
          "Datadog에 접수·환불 건수를 실시간으로 보여주는 대시보드와 건수 감소 알림을 만들었습니다. 로그를 표준화해 운송장 번호 하나로 취소·환불 등 각 처리 단계를 찾을 수 있게 했습니다.",
          "오픈 후 환불 미처리를 확인해 처리 흐름을 추적하고, CJ대한통운에 누락된 상태 코드의 의미를 확인했습니다. 운영 공통코드에 등록한 뒤 배치를 재실행했습니다.",
          "별도로 선결제 운송장의 취소 조회 전문과 판별 로직을 구현하고, POS 담당자와 응답 규격·처리 방식을 협의했습니다."
        ],
        "result": [
          "미처리 86건을 운영 설정과 배치 재처리로 복구했습니다. DB 상태뿐 아니라 고객 환불 완료 메시지와 알림톡 발송 기록까지 확인했습니다.",
          "POS에서는 선결제 운송장의 취소 판별 응답을 개발·운영 환경에서 확인했습니다. POS 프로그램 자체는 별도 담당 범위였습니다."
        ]
      }
    }
  ],
  "experience": [
    {
      "company": "GS리테일 | 통합서비스팀",
      "title": "매니저 · 백엔드 엔지니어",
      "dateRange": "2025.10 – 현재",
      "bullets": [
        "GS25·GSSHOP 통합회원의 출시 이후 인증·회원 보안 개선과 운영 로그·조회 환경을 담당",
        "AI 코드 리뷰 Agent 설계·구현: Bitbucket PR과 AWS Lambda, 사내 LLM API를 연결해 코드·사용처와 필요 시 로그·APM·SQL을 검토하고 증분 리뷰·PR 코멘트 작성 자동화 (2026.10–현재)",
        "도입 7주간 저장소 19개의 PR 155건을 리뷰하고 결함 의심 지적 520건 중 60여 건의 머지 전 수정으로 연결 (2026.12.01 재집계). 도입·수정 사례를 회사 기술 블로그에 기고",
        "Atlassian MCP 기반 Confluence 요구사항 검토와 Datadog Agent Observability 연동. 증분 리뷰로 로그인 실패 이력의 다른 호출 경로 누락을 발견해 추가 수정으로 연결",
        "AI 장애 분석 Agent 구현: Datadog Monitor → Workflow → Lambda를 연결해 APM·외부 연동 로그·Scouter SQL을 분석하고 결과 전달 자동화. 자동 복구·운영 변경은 수행하지 않음",
        "AI가 제안한 Nuxt·회원 API 로그 감축을 직접 검증해 약 43.5GB/일 적재량 감소 확인. OpenSearch 보존 7일 → 2일 및 노드 소형화, S3 로그용 Athena 외부 테이블로 날짜별 최대 1년 조회",
        "2026.08부터 ISMS-P·계정 도용 방지 프로젝트 IT Leader로 외주 개발자 2명 온보딩·코드 리뷰, DB 테이블·인덱스·권한 관리 및 서비스 일정 조율"
      ]
    },
    {
      "company": "GS네트웍스 → GS리테일 | GS25 생활플랫폼팀",
      "title": "매니저 · 백엔드 엔지니어",
      "dateRange": "2021.08 – 2025.10 (2022.10 소속 변경)",
      "bullets": [
        "blackpink 인증·인가 서버의 KMS 기반 토큰 흐름과 Spring Security 권한 처리 설계·구현 (Java 21)",
        "택배 제휴 연동, POS 취소 확인 흐름, 공통 인증·인가 및 CJ대한통운 방문택배 백엔드 개발",
        "방문택배 접수·환불 Datadog 대시보드와 건수 감소 알림, 운송장별 추적 로그 구성. 미처리 86건 재처리 및 고객 환불·알림톡 검증"
      ]
    },
    {
      "company": "마인드패스",
      "title": "공동창업자",
      "dateRange": "2018.11.30 – 2021.02.08",
      "bullets": [
        "GoogLeNet/CNN 기반 입술 움직임 인식 PoC 제작 및 실시간 시연 (상용 정확도 주장 아님)",
        "위치 기반 Android 리마인더 앱 개발과 Linux 서버·DB 운영",
        "창업지원사업 자료·발표 준비를 통해 5,000만 원 및 3,000만 원 프로그램 지원금 확보 (매출·투자 아님)"
      ]
    }
  ],
  "activities": [
    {
      "name": "GS리테일의 AI 코드 리뷰 도입기",
      "organization": "회사 기술 블로그 기고",
      "dateRange": "2026.11",
      "bullets": [
        "Agent 설계, 증분 리뷰와 운영 집계, 사람의 검토 경계를 정리한 도입 경험 공유"
      ],
      "link": "https://gsretail.tistory.com/100"
    },
    {
      "name": "모두의연구소 코칭스터디",
      "organization": "기술 멘토링",
      "dateRange": "2023 – 2025",
      "bullets": [
        "Python·Data Science·Gen AI 학습자 대상 기술 멘토링 및 실습 코칭"
      ]
    },
    {
      "name": "Rust 핵심 개념과 메모리 안전성 모델",
      "organization": "GS리테일 사내 기술 세미나",
      "dateRange": "2024",
      "bullets": [
        "Ownership·Borrowing 등 Rust 메모리 관리 개념을 사내 엔지니어에게 발표"
      ],
      "link": "https://gsretail.tistory.com/39"
    }
  ],
  "education": [
    {
      "school": "건국대학교 글로컬캠퍼스",
      "degree": "컴퓨터공학과 학사",
      "dateRange": "2014.03 – 2021.02",
      "achievements": [
        "학과 실습 서버 유지보수 및 CentOS에서 Ubuntu로의 전환",
        "신입생 계정 발급·졸업생 계정 차단, 사용자별 웹서버·DB 계정 제공 및 fork 프로세스 관리",
        "학부 연구실에서 창업 프로젝트 시작"
      ]
    }
  ]
};
