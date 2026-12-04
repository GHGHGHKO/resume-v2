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
  "aboutMe": "Java·Spring Boot로 편의점 택배와 통합회원 서비스를 개발하는 백엔드 엔지니어입니다. 최근에는 동료 개발자가 병합 전에 변경 누락을 찾을 수 있도록 AI 코드 리뷰를 설계하고 도입했습니다. 코드와 운영 근거를 연결하고, 리뷰 코멘트가 실제 수정으로 이어졌는지 후속 커밋과 개발자 조치 내역으로 확인했습니다.",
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
      "description": "회원 인증 결함 3건을 수정해 운영에 반영했습니다. 회원 API의 중복 로깅 구문 155개를 제거하고 UI 디버그 로그를 정리해, 제 담당 변경분에서 트래픽 보정 후 로그 적재량이 하루 약 43.5GB 줄어든 것을 확인했습니다.",
      "skills": [
        "Java 11",
        "Spring Boot",
        "PostgreSQL",
        "OpenSearch",
        "AWS Athena"
      ],
      "links": [],
      "detail": {
        "problem": "출시 이후 통합회원 서비스의 계정 도용 취약점, 개인정보 보호 및 운영 로그 적재량을 개선해야 했습니다.",
        "analyze": [
          "비밀번호 찾기 인증 우회와 요청 회원번호 변조 등 인증·인가 경로를 점검했습니다.",
          "운영 로그를 실측해 UI 로그와 회원 API의 중복 요청 파라미터 로깅을 분리해 분석했습니다."
        ],
        "action": [
          "비밀번호 찾기 인증 우회와 요청 회원번호 변조를 보완하고, 오답 입력으로 인증번호 만료가 연장되던 결함은 최초 발급 시각 기준으로 판정하도록 수정했습니다.",
          "회원 API에서 중복 로깅 구문 155개를 제거하고 Nuxt debug 로그를 정리해 개발·운영 로그 적재 여부를 확인했습니다."
        ],
        "result": [
          "본인 담당 로그 변경분에서 트래픽 보정 후 약 43.5GB/일 적재량 감소를 확인했습니다. 팀 1차 배포 기준 GRM 전체는 약 87GB/일(40.7%) 감소했습니다.",
          "비밀번호 찾기 인증·요청 회원 식별·인증번호 만료 결함 3건을 운영에 반영하고 최종 확인했습니다."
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
      "description": "점포 POS가 선결제 운송장의 취소 여부를 판단할 수 있도록 조회 응답을 구현했습니다. 방문택배 상태 코드 누락으로 미처리된 86건은 공통코드 등록과 배치 재실행으로 복구하고, DB·관리 화면·알림톡 기록으로 확인했습니다.",
      "skills": [
        "Java 11",
        "Spring Boot",
        "PostgreSQL",
        "Spring Batch"
      ],
      "links": [],
      "detail": {
        "problem": "제휴사마다 다른 접수·상태 전송 규약과 택배사 인터페이스를 안정적으로 운영해야 했습니다.",
        "analyze": [
          "선결제 운송장 환불 후 다른 점포에서 재접수할 수 있는 흐름과 방문택배 외부 상태 코드 미등록 문제를 확인했습니다."
        ],
        "action": [
          "외부 제휴 연동과 POS 취소 확인 흐름을 개발하고, CJ대한통운 방문택배 연동·운영 대응을 맡았습니다.",
          "별도 취소 조회 전문과 취소 판별 로직을 구현하고 POS 담당자와 응답 규격·처리 방식을 협의했습니다.",
          "방문택배의 상태 코드 누락으로 미처리된 86건은 공통코드 등록과 배치 재실행으로 복구하고 DB·Backoffice·알림톡 기록을 확인했습니다."
        ],
        "result": [
          "선결제 운송장과 주문 행 유무를 이용한 취소 판별 응답을 개발 환경과 운영 환경에서 확인했습니다. POS 프로그램 구현은 별도 담당 범위입니다.",
          "미처리 86건은 애플리케이션 코드 수정·배포가 아닌 운영 공통코드 등록과 배치 재실행으로 복구했습니다. 정확한 복구 시간은 산출하지 않았습니다."
        ]
      }
    },
    {
      "name": "RunMarket | AI 보조 개인 프로젝트",
      "description": "러너의 위치를 관전자가 볼 수 있는 모바일 앱을 만들고, 앱·서버·배포 구성을 맡아 App Store와 Google Play에 출시했습니다. k6 실험은 러너 위치 송신 경로를 대상으로 진행했고, 러너가 늘어날 때 모바일 UI에서 크래시를 관찰했습니다.",
      "skills": [
        "React Native",
        "Expo",
        "Spring WebFlux",
        "Redis",
        "Kubernetes",
        "Helm"
      ],
      "links": [
        {
          "name": "서비스",
          "url": "https://about.runmarket.cc/"
        },
        {
          "name": "GitHub 저장소",
          "url": "https://github.com/runmarket-cc/runmarket-pacer"
        }
      ],
      "detail": {
        "problem": "관전자가 이동 중인 러너의 위치를 확인할 수 있도록 위치 공유 앱을 만들었습니다.",
        "analyze": [
          "k6 실험은 러너 위치 송신만 대상으로 했으며 관전자 구독·브로드캐스트와 전체 모바일 앱 흐름은 검증하지 않았습니다.",
          "러너 수가 많아졌을 때 클라이언트 UI 크래시가 관찰됐습니다."
        ],
        "action": [
          "AI 도구를 활용해 모바일 앱·서버·배포 구성을 만들고 양대 앱 스토어에 출시했습니다.",
          "앱 기능을 수동 확인하고 공개 저장소의 과장된 부하 테스트 표현을 정정했습니다."
        ],
        "result": [
          "iOS App Store와 Google Play에 앱을 출시했습니다.",
          "1,000명 동시 처리량, 오류율 0% 또는 종단 간 관전자 전달 성능은 검증된 결과로 제시하지 않습니다."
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
        "Nuxt·회원 API 로그 개선분에서 트래픽 보정 후 약 43.5GB/일 적재량 감소 확인 (2026.09 비교 구간)",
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
        "방문택배 상태 코드 누락으로 미처리된 86건을 공통코드 등록·배치 재실행으로 복구"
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
