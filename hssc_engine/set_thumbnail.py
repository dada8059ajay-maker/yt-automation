#!/usr/bin/env python3
"""Set a custom thumbnail on an already-uploaded YouTube video (HSSC Engine).

Reads OAuth tokens from the environment (GitHub Secrets):
  YT_CLIENT_ID, YT_CLIENT_SECRET — OAuth client (same for all channels)
  Refresh token env var, passed with --refresh-env (HSSC -> YT_REFRESH_HSSC)

Usage:
  python3 set_thumbnail.py --video-id aT44Znyfo1o --thumbnail out.jpg --refresh-env YT_REFRESH_HSSC

No secrets are hardcoded. If any token env var is missing, the script exits
with a clear error and sets nothing.
"""
import argparse
import os

from googleapiclient.discovery import build
from googleapiclient.http import MediaFileUpload
from google.oauth2.credentials import Credentials


def build_service(refresh_env):
    client_id = os.environ.get("YT_CLIENT_ID")
    client_secret = os.environ.get("YT_CLIENT_SECRET")
    refresh_token = os.environ.get(refresh_env)
    missing = [
        name
        for name, val in (
            ("YT_CLIENT_ID", client_id),
            ("YT_CLIENT_SECRET", client_secret),
            (refresh_env, refresh_token),
        )
        if not val
    ]
    if missing:
        raise SystemExit("Missing GitHub Secrets (env vars): " + ", ".join(missing))
    creds = Credentials(
        token=None,
        refresh_token=refresh_token,
        token_uri=os.environ.get(
            "YT_TOKEN_URI", "https://oauth2.googleapis.com/token"
        ),
        client_id=client_id,
        client_secret=client_secret,
    )
    return build("youtube", "v3", credentials=creds)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--video-id", required=True)
    ap.add_argument("--thumbnail", required=True)
    ap.add_argument("--refresh-env", required=True)
    args = ap.parse_args()
    service = build_service(args.refresh_env)
    media = MediaFileUpload(args.thumbnail, mimetype="image/jpeg", resumable=False)
    resp = service.thumbnails().set(
        videoId=args.video_id, media_body=media
    ).execute()
    print("THUMBNAIL_SET video_id=" + args.video_id + " " + str(resp))


if __name__ == "__main__":
    main()
