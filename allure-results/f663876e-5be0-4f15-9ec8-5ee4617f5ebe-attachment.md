# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Demo_site\demoqa_sample.spec.ts >> test to verify the signup functioality
- Location: tests\Demo_site\demoqa_sample.spec.ts:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link [ref=e4] [cursor=pointer]:
      - /url: https://demoqa.com
  - generic [ref=e8]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - generic [ref=e13] [cursor=pointer]: Elements
        - list [ref=e25]:
          - listitem [ref=e26] [cursor=pointer]:
            - link "Text Box" [ref=e27]:
              - /url: /text-box
          - listitem [ref=e30] [cursor=pointer]:
            - link "Check Box" [ref=e31]:
              - /url: /checkbox
          - listitem [ref=e34] [cursor=pointer]:
            - link "Radio Button" [ref=e35]:
              - /url: /radio-button
          - listitem [ref=e38] [cursor=pointer]:
            - link "Web Tables" [ref=e39]:
              - /url: /webtables
          - listitem [ref=e42] [cursor=pointer]:
            - link "Buttons" [ref=e43]:
              - /url: /buttons
          - listitem [ref=e46] [cursor=pointer]:
            - link "Links" [ref=e47]:
              - /url: /links
          - listitem [ref=e50] [cursor=pointer]:
            - link "Broken Links - Images" [ref=e51]:
              - /url: /broken
          - listitem [ref=e54] [cursor=pointer]:
            - link "Upload and Download" [ref=e55]:
              - /url: /upload-download
          - listitem [ref=e58] [cursor=pointer]:
            - link "Dynamic Properties" [ref=e59]:
              - /url: /dynamic-properties
      - generic [ref=e62]: Forms
      - generic [ref=e75]: Alerts, Frame & Windows
      - generic [ref=e87]: Widgets
      - generic [ref=e100]: Interactions
      - generic [ref=e112]: Book Store Application
    - generic [ref=e124]:
      - heading "Text Box" [level=1] [ref=e125]
      - generic [ref=e127]:
        - generic [ref=e128]:
          - generic [ref=e129]: Full Name
          - textbox "Full Name" [ref=e132]: Manthan
        - generic [ref=e133]:
          - generic [ref=e134]: Email
          - textbox "name@example.com" [ref=e137]: manthan@gmail.com
        - generic [ref=e138]:
          - generic [ref=e139]: Current Address
          - textbox "Current Address" [ref=e142]: Pune Maharashtra
        - generic [ref=e143]:
          - generic [ref=e144]: Permanent Address
          - textbox [ref=e147]: Pune Maharashtra
        - button "Submit" [active] [ref=e150] [cursor=pointer]
        - generic [ref=e152]:
          - paragraph [ref=e153]: Name:Manthan
          - paragraph [ref=e154]: Email:manthan@gmail.com
          - paragraph [ref=e155]: Current Address :Pune Maharashtra
          - paragraph [ref=e156]: Permananet Address :Pune Maharashtra
      - iframe [ref=e160]:
        - generic [ref=f5e2]:
          - link [ref=f5e4] [cursor=pointer]:
            - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjssQJu5PyWcbqMgnPJN1UqpGkLp37O9IOaH5JA7XP8ARA2YBHXemiEuxIqbW_Jyy8mCnueml0F0V9Os_feRbEX7EUv0bifK3js4j_IdvutOyj3bvqmbCnZlJxi6cKK2BwUZyCdxcNyjwrjFCZGiCChV7JLDrZ6JBcbNvtE5CjuESxWXN8SzSIbQRXqmLdwCxO2pbhytz4SgyPYNpoyfupRHVZh9hvuW7O11XqSC-S2A-B-9KIOP_T-jycYKirrjWFeNFujbubDAXvIwGo-MYrmLVvr52bNuMsMBZcw3jkT_OsRiqJXu5OEHOjqs-PoyvV2FKzUOoIgYeCnjrZ-BEiJZDyYGDjFLH9gmh3HlfL2Gd0DxWWXf2ybYC7ueV3EKs6xl_aWGsGNWar49KPiKM0aGlk-Vy7S27CBLYwZtKTKSWlp5BtJtTbjg3cWnf3InlTj8ltsNdVERNYgcoi2MiPta_KvbcE6qq_RrhNmeM_YwRGte3deEu12TEnRC1mWI4ZAO2Vdgh1J0QfrCDfarwcVukxtFU283WUvwz3Ek7o88XucmpzDOF8mRbkr1XXKP3oqFkLExFiJ0r1TxWGdjiGxv58O3VRmDmje9TAXvJhIC21wsyXx-3aPLuH0vNefA3utNTxxLaDfpy9djk053m2LC0ja2IYbqhnrNbWq2-bUG3DzOS4Nj1G3qIWQ6jJW6dpjcn1dkxdm4epqAEf7-Tom-SLlXhoKl4S8foEdYFm2zyWAI-19OOo2oCjyU1RTRLKeSfJxzoc-qAU3sojPgNmbkLj67itNfYVJmt6zIY3DnYtQmVYAmUm6we1rsFdlrmoR7aa_7af4qRAlecMbnAu5yMKgnB7MIMDFlmgyyx5ejKwxpcEi6-ACXXkjZhdQZX-hPEeOzMYtAXeCqBaZnS87jvdPK9YPk3-xmnXvMUXrPYQbHNl-7JPAwYjJSX0qZPJtFXdP7IPFx6rWmu14-c0CZNDynfiXM9yyUtjA8e1FE2W0gahvzJpZMMt-voXSsKl7KUeLvivnH1R7B72Sl8L-XDCO91Tgw2dvzjSQfuIDK-PzFBU2wNrxl0cZVDVKW9F7rPBJvehC8gcRbJqD0fA5lZkzHmF9qpqAR4x9v6J2iddXGyZB2C6l2NcmaFgqoKo1W2dtixPu0f626e5rkz0xH_3jH87pXxPQvyhSJj8IsTWClRIYIhp9W5bmUcavqaK0y6XzNFLvUmk_X32ZOWvn35xhfJNFhHGdUYoDDF7abdhyNtzvCQUHC1U1kQ6xlGRRlHCfmdzBFwQr1MHh3Mmb_L1YxlclKYCfVdyMh2XBfviLKSwDLya7bGN46Ehc_zZFY87PyuoQ-mOEvCbW3A-YZJc9EATV5orDSKHNnng1KTR0kOGpMgyET9C2U6TVHjoGHYBm1cQKpomLZC87KNKAIRZ8Ri1zzZfrSeUUby1AnjXaJ7XIOG4x20wefOy-KEYMOxFDI1G7lfG0jLlM9AD4ALc8KLAAdX41jSIKTkMTr8kspqFEcz_tnayOD6airp2x2GaW1DOduwABsevVgvgSo12UKF0QjNVxq_vAwJfOlf0DRoFxXEzH6S1mBS_dW4ApR5_1IECbHqmz3As7ZSVVqDId6B_2Ac68STwrMTyqkvI2qod2IIxDNFtAGmts2i5tKpFixE17904WjqmN1AJ_WRmF1VcECsmCgjnu-OM4QgsvmtTs2Oz9VEJNvLuqXji2bFTpQ0J6VkVxFuPtVqYYTGnbWfwXI48A6DaNlZdr8tXR4Z2Wi5C1CQ8WRBNLAcmb55BZkS1VFD-s1iKExzlB4BLvcg7tP_pQ348HePArp57RdyHwPEVjRChU8&sai=AMfl-YSRpUPp3op318J5DRsF1kV2-BY2JrDiPOyf99AWVDbm7K5HwZargbxII_7LOViu30-P1Jc25Ekrk6UIMEuyxST4wl1p6cuNYPoBs91yMWI4V72HiMK6viFhWxMQnghWOn_iyvKrEVGIqr1nXS2wBnYB53xYm-AxMlxzogVZ0DYLVpkfebujx1UVaO3kWgjxfNscUXMbT7ti4KUZPbIo-ph_QKnwOIebOgdvMppE2VKYTH8cSU0_uG5ZK8NxeFZmaVw-ybnU7v5OPvdrfpitk7kBGCtNjYS75uwmZQln9b5gNljCG5CEZVbpc2TSK-ioAz1OI4_rxYZ26nXeKo2tyJ0EurIXK_evICZpyzKZmMZp7cFt2lA7vnT-1gu53jLtFhzuJZ7VYa1yvNJz300IddSSf1IrolEG1PJcy1ZRruF1ejOXlVbmLUMBj_SNx8X5ZqS67CJgemHWir_g5yaM3SWdRFN-QyufkXC__9QjOokBci-bjgWwq-UacfTPOfErI66z_obNaB2htlK9U1mZ9VCe8h1fqxSnoHNaU9-7BI4_zNV0aJnOy43MlbLauj0jKx-GI9SnoiQNeuUrz-AHeYTj_wgmolD4Yhq9zFCosWV9qTPwj-rsl-ba_FySW8jR3vly8YY2voF1oV_J9IL1fahvbPvH8nsRVZGE3U7zFznW_GzVKfOuSyN8F1KPXXnd2qgvWjsc-Ev2chm3iRDQFBJXdq4TRHK8nqI0irbX2P06pxyssioccKLl3y_z3fW2sOfPh1YTpmN5OedFeX59vzOzQ64IkJf4vhhrUTE3GXDWryxkbxOG3qX_ZWYzcYj9sFoptmlITDbHOKtNu_4FdRxliwWpl_ucMCI5_Cdq7B5x6yXYbiy_sUbtUDJXwnvXiFVt_XqgfkaEo9EEGsXmIvgXz8M069lX6iswe69Wt63mhuW7Vb5gAWoEcBsanVD-F47Z9mk7CV1HFFrGHgQithZYrgvTSEqiZIwCEVzWuJJVgDc4ML0Jlh63xA&sig=Cg0ArKJSzDceh0X23FbU&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://www.lenovo.com/in/en/d/deals/business%3Fcid%3Din:display:0xwomy%26dclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24159655819
            - img "Advertisement" [ref=f5e5]
          - generic [ref=f5e6]:
            - generic:
              - generic [ref=f5e7] [cursor=pointer]
              - button [ref=f5e12] [cursor=pointer]
    - iframe [ref=e168]:
      - generic [ref=f7e2]:
        - link [ref=f7e4] [cursor=pointer]:
          - /url: https://adclick.g.doubleclick.net/pcs/click?xai=AKAOjssUhfarGNqSKpXXq1yulogvdj4adnfW-xHi6zsesOOqE4ZvUb1cEaWLaxZanHcKTJal9sQWpjdfAWfNkcsVhCefPAvzg4VgD2yeJz4k1nNfk2wAXhaKqSYHTo1Y0PY3BfQQ5huEDAioUCRw6TqwSHdy-Kz74peQFMYj6wAO7CwE3baP5ektd6-gnU_uh3iXGyGwK8v3XfwZpFq2UqAtiRkZKciGeG0H3S_aZHyd4dSBTwdCmHEiVHzYcHt_0GjLWfgPpCWAS5L1CAF2Exyad7YjhR7Iuh8RMkJLjARrCGRqXuPmOiJ9Zs7g6teNOEIN_Xf-QF8D-nz1jNZnjHuiuZ4r7HVFmuijSHqJqTroBvOwmi54DKRVmbxhl2VYk2NqgBIdZkF90f2BTkSMF0lKb6dWueWfwpswwl3CRqUnZl0TiZVtOwuESSYisH6TvJw3S7pLvdfHSf_yacD4p2GIUNYhjx_oRnwvM6qBTYjVIs3OonCwCYnFEtYlRWvP_5SVOGpFZozIBStGDc-pqGNK4FpsdZAhOvgs0w9gWdxE3nA-_TvCYhWwOAaECirE5SaMOQTA2Z1ZM2f8HitKktbinGc1OZDZ4ZBZRywMYG3rR6IqQVNbMCmY-WXH_aSMiutJY0YT6RS4StKWubK3gEvCmxMUnMZSN_8CjRMwFB3xM98BijqlGYUxInwWBNbW1UE4wSP2wtTMlwxmGwHE1UeU7dpMsu9pdYWE8IBQZvPKlVWeIx-RfMPeK23JhrhTyQxpvZYdmn6kTxWuTONmT2aWmeIuEu3KjQ7sGNIysafeV_ryQwEAzWrOgw3m6JcdGot6BrOkZh7Wk8OmQzrAh85Fol2OHnuqWqSS00XqH2ekoTpYkHm8wGkLPUjucxq5agnS9UmbrweoArYiEofDuQrQrElBYaIv2ljfuwj9EdJ5lLUmMNsO49212KHC_Rs4kZVS3VenHyLLcCGaGCG3aUA-T5fPVA-Uc7Kj2d1CokHswhMIznirUwiy5-E2TBRwxU0NVDmmu6gXUZLyf-uclk78yWHA0HxwyHrKeFCRf5Ac-Xse_ezMVAWX1uBJT8cLrrTKvfICBK1iAbIxpXnPLmTMgEy3o_oLmb7oKCdpUN23PFBnVPwqvTXNVO79Y9n7br7RPk_C9BcBAJ_TCLu5_vJUVd8MnLIqHcxVwBlcoyHfDC0bzQ6u06SlFrOGhHcJFK5Q1dvidiKhVzkVRKuyvCqR3SXiWaXdrZheR11MuSPUvcANKko4fOvLfL6YEAEWUYmxTUKJlym9AyjMjIsdsvnCcbBz6dhmJDfY7B8HedXkve-DwsMLK8mlaMVemyt3rPdbhaYlAP6BfTEabDJY2pBbUEyfTEqp77r83bHiM89sb5tPPZeGOiYTsrS3nZsXgHg8DuXEmaRE-7TMe9lFXRPpz8f-d9S8eERr2m786HxypuAT37FrKSzh8cu1Xz1Lv5nh7k4L4eHkZAL01qOh3XxHPpxt3-Yxu_xXxhbGy96_b6mscQnPsk0W3Nnb7ovCZ_GU5Pb0C-mS5NWbnDqAb5sci5TLQv16SRgEceoHHfIpsg_zwe1Pw1AQnqBOsPvasrc_oitL4xvtUUnthU2_VFC8bVNuhnrAmoflK5Z23tvWDCsQjX8bo4vYubFvs-fHW6-AA9Gj4W5QPUXUULtUbfNIKRLxO4SoetdU&sai=AMfl-YSO9WBD5bj32Q5ebNsjxywjeG5pHW5TY7nGwtt_ct6GFhcnsyvYwpQwuFgN_gvB_dZpvM_GA1R7W_av5vEl432ze0XkG_wcMGdirkR26rU_-aPjZhEuTox_TfDmxT1gdy-OTTNeasxjSWcpvNoao3XkVHbjFtN_dG_kEfVDnI9G_Gn66Vv15SIUEnApOoqI4OvnPjdqZkxm6Tuu7dsK0d-nSavfn3IXSc4fXxrMpqJ8wMhHVHPPyJhfdDv_YLqLst7tU6ml22XR27GQdkrInvwHLdedRltIQfdSqrNkcppBJG81eMotSQglhTywva_qpvVqMRSPXDQg_aCBlGcoYNiJ1XHsNs97DkZCIiVO0ABaYiXaOIw1-49Wwsyaqx17ekIXVlfQ-kOMKpiz6CehqViTlu-zlLpdoK-eHcZARudj6YtvDZimKWyrO0l7M5sUIyem0OasMdAA77eZRaEB20vtppVGFdhXURaJ7MRaDkJotJNQ2GOEaVGYL3_0d60_HDWTxsa0IuWWlrh3xyEG2IGSVMnhBfO5H21xKpk_t79yRl4Oj_CXQ_EHAeuNOfUpI3TC8Dn4pTT5eO4nkXW6hlBYmUKJNcrfRCd_KHo-HRZvniFBslOiCfde1HCxEnCgoT4KO1__wmvpwb2agSZ1LbBsZWopmOB47RZpFqo-ZTAgZszmFv9fVOUs-feEYQcwj2wV8uGVAuFR7OWFbh4-M7YdzdIrbhEvtMMxGDK3Yz_YAKa7h9yo3ePUsqefZSfsVVSMPDpPOqAjIhGYsbjdIDJuuTNdlKYGNwYV7-TPT9xE8YsemsnDM_2JMfEDQPxreEfMISmx6IrDtArfQITNZTlAofh4Ap7UWDphdLBh-oQrvky6rvX1fqVn-UY3ErYKHv3DdPaoz8xSMFqH5Dp7UHXPYQznQp19NjTg_6L4QI6TzDI2MsTxFrpOGuHp9cM3nzd8y-zXxmeQrDFxUwBauM9YkthU9e4&sig=Cg0ArKJSzBHYzU7FnG7K&fbs_aeid=%5Bgw_fbsaeid%5D&urlfix=1&adurl=https://beyondappliances.in%3Fdclid%3D%25edclid!%26gad_source%3D7%26gad_campaignid%3D24226326409
          - img "Advertisement" [ref=f7e5]
        - generic [ref=f7e6]:
          - generic:
            - generic [ref=f7e7] [cursor=pointer]
            - button [ref=f7e12] [cursor=pointer]
  - contentinfo [ref=e169]:
    - generic [ref=e170]: © 2013-2026 TOOLSQA.COM | ALL RIGHTS RESERVED.
```